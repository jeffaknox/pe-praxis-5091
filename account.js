"use strict";

window.createPraxisAccount = function ({ readProgress, guestProgress, switchProgress, refreshView }) {
  const config = window.PraxisAccountConfig || {};
  const configured = /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(config.url || "") &&
    /^sb_publishable_[\w-]+$/.test(config.publishableKey || "");
  const redirect = new URL(location.pathname, location.origin);
  redirect.searchParams.set("account", "return");
  let client;
  let user;
  let current;
  let pending = Promise.resolve();
  let status = configured ? "Connecting to account service…" : "";
  let ready = false;
  let recovery = false;
  let busy = false;

  function notify(message) {
    status = message;
    refreshView();
  }

  async function load(record) {
    const { data, error } = await client.from("praxis_progress").select("revision, progress")
      .eq("user_id", record.id).maybeSingle();
    if (current !== record) return;
    if (error) {
      notify("Could not load synced progress. Changes you make now stay in this browser until you retry.");
      return;
    }
    if (record.dirty && record.revision === null && data) {
      record.conflict = true;
      notify("This device and your account both have progress. Choose which version to keep.");
      return;
    }
    if (!record.dirty) {
      record.revision = data?.revision ?? 0;
      switchProgress(record.id, data?.progress ?? {});
    } else if (record.revision !== (data?.revision ?? 0)) {
      record.conflict = true;
      notify("Another device updated your progress. Choose which version to keep.");
      return;
    }
    record.loaded = true;
    notify(data ? "Account progress loaded." : "Your account is ready to save study progress.");
    if (record.dirty) queueSync();
  }

  function queueSync() {
    const record = current;
    if (!record?.loaded || record.conflict || record.queued || !record.dirty) return;
    record.queued = true;
    pending = pending.then(async () => {
      record.queued = false;
      if (current !== record || record.conflict || !record.dirty) return;
      const snapshot = readProgress();
      const nextRevision = record.revision + 1;
      const table = client.from("praxis_progress");
      const { data, error } = await (record.revision === 0
        ? table.insert({ user_id: record.id, revision: nextRevision, progress: snapshot })
        : table.update({ revision: nextRevision, progress: snapshot }).eq("user_id", record.id).eq("revision", record.revision))
        .select("revision").maybeSingle();
      if (current !== record) return;
      if (error && error.code !== "23505") {
        notify("Progress is saved in this browser. Cloud sync failed. Retry from Account.");
        return;
      }
      if (!data) {
        record.conflict = true;
        notify("Another device updated your progress. Choose which version to keep.");
        return;
      }
      record.revision = data.revision;
      record.dirty = false;
      saveMetadata(record);
      notify("Progress synced.");
      if (JSON.stringify(snapshot) !== JSON.stringify(readProgress())) changed();
    }).catch(() => {
      record.queued = false;
      if (current === record) notify("Cloud sync failed. Retry from Account.");
    });
  }

  function saveMetadata(record) {
    try {
      localStorage.setItem("praxis-sync:" + record.id, JSON.stringify({ revision: record.revision, dirty: record.dirty }));
    } catch {}
  }

  function changed() {
    if (!current) return;
    current.dirty = true;
    saveMetadata(current);
    queueSync();
  }

  function authChanged(event, session) {
    if (event === "PASSWORD_RECOVERY") {
      recovery = true;
      location.hash = "account";
    }
    if (redirect.searchParams.get("account") === new URL(location.href).searchParams.get("account")) {
      history.replaceState(null, "", location.pathname + "#account");
    }
    const nextUser = session?.user;
    ready = true;
    user = nextUser;
    if (current?.id === nextUser?.id) {
      if (event === "INITIAL_SESSION" && !nextUser) status = "";
      if (event !== "TOKEN_REFRESHED") refreshView();
      return;
    }
    current = null;
    switchProgress(nextUser?.id);
    if (!nextUser) {
      notify("You’re using the guide as a guest.");
      return;
    }
    let metadata;
    try { metadata = JSON.parse(localStorage.getItem("praxis-sync:" + nextUser.id)); } catch {}
    current = { id: nextUser.id, revision: metadata?.revision ?? null, dirty: metadata?.dirty === true };
    notify("Loading your synced progress…");
    load(current).catch(() => notify("Could not load synced progress. Retry from Account."));
  }

  async function connect() {
    if (!configured) return;
    try {
      const { createClient } = await import("https://esm.sh/@supabase/supabase-js@2.89.0");
      client = createClient(config.url, config.publishableKey);
      client.auth.onAuthStateChange((event, session) => setTimeout(() => authChanged(event, session), 0));
    } catch {
      notify("Account service is unavailable. You can continue as a guest.");
    }
  }

  async function submit(form) {
    if (!ready || !client || busy) return;
    const { email, password } = Object.fromEntries(new FormData(form));
    const requested = form.dataset.accountForm;
    if (["create", "reset"].includes(requested) && !config.publicRegistration) return;
    form.reset();
    busy = true;
    try {
      let result;
      if (requested === "create") {
        result = await client.auth.signUp({ email, password, options: { emailRedirectTo: redirect.href } });
        if (!result.error && !result.data.session) notify("Check your email for a confirmation link, then sign in.");
      } else if (requested === "reset") {
        result = await client.auth.resetPasswordForEmail(email, { redirectTo: redirect.href });
        if (!result.error) notify("If an account uses that email, a reset link will arrive shortly.");
      } else if (requested === "new-password") {
        result = await client.auth.updateUser({ password });
        if (!result.error) {
          recovery = false;
          notify("Your password was updated.");
        }
      } else {
        result = await client.auth.signInWithPassword({ email, password });
      }
      if (result.error) notify(result.error.message);
    } catch {
      notify("Could not reach the account service. Try again.");
    } finally {
      busy = false;
    }
  }

  async function action(name) {
    if (!current) return;
    const record = current;
    if (name === "sign-out") {
      if (record.dirty && !window.confirm("Some progress has not synced. It will stay in this browser. Sign out anyway?")) return;
      const { error } = await client.auth.signOut({ scope: "local" });
      if (error) notify(error.message);
    } else if (name === "import-guest" && record.revision === 0 && !record.dirty) {
      const snapshot = guestProgress();
      if (!snapshot || !window.confirm("Copy the guest study progress from this browser into your account?")) return;
      switchProgress(record.id, snapshot);
      changed();
    } else if (name === "retry") {
      if (record.loaded) queueSync();
      else await load(record);
    } else if (name === "keep-account" || name === "keep-device") {
      const { data, error } = await client.from("praxis_progress").select("revision, progress")
        .eq("user_id", record.id).maybeSingle();
      if (current !== record) return;
      if (error) {
        notify("Could not load the account version. Try again.");
        return;
      }
      record.revision = data?.revision ?? 0;
      record.conflict = false;
      record.loaded = true;
      if (name === "keep-account") {
        switchProgress(record.id, data?.progress ?? {});
        record.dirty = false;
        saveMetadata(record);
        notify("Account progress loaded.");
      } else {
        changed();
        notify("Syncing this device’s progress…");
      }
    }
  }

  return { connect, changed, submit, action, state: () => ({ configured, ready, status, user, recovery, publicRegistration: config.publicRegistration === true, conflict: current?.conflict, canImport: current?.loaded && current.revision === 0 && !current.dirty && Boolean(guestProgress()) }) };
};
