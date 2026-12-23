const elementaryLiteracyQuestions = [
  {
    prompt: "The teacher says “mip” and asks a student to say it again with /s/ in place of /m/. No print is shown. Which skill is the teacher checking?",
    options: ["Onset–rime blending", "Phoneme substitution", "Decoding", "Spelling"],
    answer: 1,
    explanation: "The student changes one individual speech sound and says “sip.” The task uses speech sounds alone."
  },
  {
    prompt: "A student maps the spoken word “ship” into sound boxes and fills them with letter tiles. Which grouping shows the phoneme–grapheme correspondences?",
    options: ["s | h | i | p", "shi | p", "s | hi | p", "sh | i | p"],
    answer: 3,
    explanation: "Ship has three phonemes. The consonant digraph sh uses two letters to represent the first sound."
  },
  {
    prompt: "A student orally segments “fin,” “fit,” and “pin” accurately. In print, the student reads fin as fan and writes pat for dictated “pit.” What should the teacher teach next?",
    options: ["Explicitly connect short /ĭ/ to i, then contrast and practice reading and spelling short-i and short-a words.", "Practice clapping syllables in multisyllabic words.", "Teach the student to predict unfamiliar words from the illustrations.", "Practice oral initial-phoneme deletion until it is automatic."],
    answer: 0,
    explanation: "The student can separate the spoken sounds in similar words. The printed errors point to applying the vowel spelling in decoding and encoding."
  },
  {
    prompt: "After teaching the sh digraph with shop and wish, which check best shows whether a student can apply the pattern independently?",
    options: ["Ask the student to reread shop and wish while the teacher points to the digraph.", "Have the student match pictures of a shop and a fish.", "Ask the student to read fresh words such as shed and rush using other taught patterns, and record the sh responses.", "Ask the student to name the letters s and h."],
    answer: 2,
    explanation: "Fresh words with taught patterns isolate transfer of the digraph in initial and final positions. Examples used during instruction primarily show performance on those examples."
  },
  {
    prompt: "A first-grade student reads lamp as lap and spells milk as mik. What brief follow-up best separates difficulty hearing all the phonemes from difficulty representing them in print?",
    options: ["Time the student reading a familiar passage.", "Ask the student to orally segment similar words such as “camp” and “silk,” then compare the spoken responses with decoding and spelling on comparable items.", "Ask the student to tell what pictures of lamps and milk have in common.", "Repeat the same spelling items immediately after showing the correct answers."],
    answer: 1,
    explanation: "An oral probe removes the print demand. Comparing oral segmentation with reading and spelling helps locate the difficulty before choosing instruction."
  },
  {
    prompt: "A group knows common consonants and short a. The teacher introduces the high-frequency word said. Which routine best connects speech to print?",
    options: ["Have students memorize the word's outline.", "Have students say each letter name and copy the word five times.", "Ask students to use a picture and the first letter to guess the word.", "Have students say /s/ /ĕ/ /d/, map s and d, explicitly teach the unexpected ai spelling, then practice reading and writing said."],
    answer: 3,
    explanation: "Students map the familiar consonants and attend directly to the unexpected vowel spelling. Reading and writing provide practice retrieving the full spelling."
  }
];

const literacyChecks = new Map([["elementary-literacy-check", elementaryLiteracyQuestions]]);

function literacyKnowledgeCheck(id) {
  const questions = literacyChecks.get(id);
  return `
    <section class="lesson subsection" aria-labelledby="${id}-title">
      <h2 id="${id}-title">Check Your Understanding</h2>
      <p>Choose one answer for each question, then check your score and review the explanations.</p>
      <form id="${id}">
        ${questions.map((question, index) => `
          <fieldset class="literacy-question">
            <legend>${index + 1}. ${html(question.prompt)}</legend>
            ${question.options.map((option, optionIndex) => `
              <label class="choice">
                <input type="radio" name="literacy-${index}" value="${optionIndex}" required>
                <span>${html(option)}</span>
              </label>`).join("")}
            <p class="feedback" hidden></p>
          </fieldset>`).join("")}
        <div class="actions">
          <button class="button primary" type="submit">Check answers</button>
          <button class="button" type="reset">Reset check</button>
        </div>
        <p class="literacy-result" role="status"></p>
      </form>
    </section>`;
}

document.addEventListener("submit", event => {
  const form = event.target;
  const questions = literacyChecks.get(form.id);
  if (!questions) return;
  event.preventDefault();
  const responses = new FormData(form);
  let correct = 0;
  form.querySelectorAll("fieldset").forEach((field, index) => {
    const question = questions[index];
    const selected = responses.get("literacy-" + index);
    const right = selected === String(question.answer);
    if (right) correct += 1;
    field.querySelectorAll(".choice").forEach((label, optionIndex) => {
      label.classList.toggle("correct", optionIndex === question.answer);
      label.classList.toggle("missed", String(optionIndex) === selected && !right);
    });
    const feedback = field.querySelector(".feedback");
    const answer = question.options[question.answer].replace(/\.$/, "");
    feedback.textContent = (right ? "Correct. " : "The correct answer is “" + answer + ".” ") + question.explanation;
    feedback.hidden = false;
  });
  form.querySelector("[role=status]").textContent = correct + " of " + questions.length + " correct.";
});

function clearLiteracyFeedback(form) {
  form.querySelectorAll(".choice.correct, .choice.missed").forEach(label => label.classList.remove("correct", "missed"));
  form.querySelectorAll(".feedback").forEach(feedback => { feedback.hidden = true; });
  form.querySelector("[role=status]").textContent = "";
}

document.addEventListener("reset", event => {
  if (literacyChecks.has(event.target.id)) clearLiteracyFeedback(event.target);
});

document.addEventListener("change", event => {
  const form = event.target.form;
  if (literacyChecks.has(form?.id) && form.querySelector("[role=status]").textContent) {
    clearLiteracyFeedback(form);
  }
});

function elementaryLiteracyPage(state) {
  return `
    <div class="narrow elementary-literacy">
      <a class="breadcrumb" href="#${state.slug}/elementary-education">Elementary Education K–5 exam paths</a>
      <header class="page-intro">
        <h1>Phonemic Awareness and Phonics</h1>
        <p>Elementary literacy for Praxis 5205 and NES 890. Use what a student says, reads, and spells to choose a specific next teaching step.</p>
      </header>

      <section class="lesson" aria-labelledby="literacy-map-title">
        <h2 id="literacy-map-title">How the Literacy Exams Align</h2>
        <p><strong>Praxis 5205</strong> has 90 selected-response questions and 3 constructed responses. <strong>NES 890</strong> has 100 multiple-choice questions and 2 open responses, one on foundational skills and one on reading comprehension.</p>
        <div class="literacy-table-wrap" tabindex="0" role="region" aria-label="Literacy exam alignment">
          <table class="literacy-table">
            <thead><tr><th scope="col">Study topic</th><th scope="col">Praxis 5205</th><th scope="col">NES 890</th></tr></thead>
            <tbody>
              <tr><th scope="row">Speech sounds and emergent literacy</th><td>I · Phonological and phonemic awareness and emergent literacy</td><td>0001 · Emergent literacy and the alphabetic principle</td></tr>
              <tr><th scope="row">Phonics, spelling, and word analysis</th><td>II · Phonics and decoding<br>V · Decoding–encoding and spelling</td><td>0002 · Phonics, high-frequency words, and spelling<br>0003 · Word analysis</td></tr>
              <tr><th scope="row">Fluency and vocabulary</th><td>III · Vocabulary and fluency</td><td>0004 · Fluency<br>0005 · Academic language and vocabulary</td></tr>
              <tr><th scope="row">Comprehension and writing</th><td>IV · Literary and informational comprehension<br>V · Written expression</td><td>0006–0007 · Literary and informational comprehension<br>0009 · Integrated literacy instruction</td></tr>
              <tr><th scope="row">Assessment and written responses</th><td>Assessment across categories<br>VI · Assessment and instructional decision making</td><td>0008–0009 · Assessment and instruction<br>0010–0011 · Foundational skills and comprehension open responses</td></tr>
            </tbody>
          </table>
        </div>
        <p class="literacy-note">This lesson focuses on speech sounds and beginning phonics, and gives you practice making instructional decisions for both exams.</p>
        <ul class="refs">
          <li><a href="https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5205.pdf">ETS study companion for Praxis 5205</a></li>
          <li><a href="https://www.ut.nesinc.com/Content/StudyGuide/SA_SG_OBJ_890.htm">Pearson test design and framework for NES 890</a></li>
        </ul>
      </section>

      <section class="lesson subsection" aria-labelledby="literacy-sounds-title">
        <h2 id="literacy-sounds-title">From Spoken Sounds to Print</h2>
        <h3>Listen for the Unit of Sound</h3>
        <ul class="refs">
          <li><strong>Phonological awareness</strong> includes noticing and working with syllables, rhyme, onset and rime, and individual sounds. Clapping the two syllables in “sunset” is one example.</li>
          <li><strong>Phonemic awareness</strong> deals with individual sounds in spoken words. Blend /m/ /ă/ /p/ to say “map,” segment “map” into three sounds, or change /m/ to /t/ to say “tap.” You can assess these skills orally.</li>
          <li><strong>Phonics</strong> links sounds to their spellings. A student decodes <em>map</em> by using the letters to read the word. A student encodes it by hearing the sounds and choosing letters to spell them.</li>
        </ul>
        <h3>Teach Sound–Spelling Connections</h3>
        <p>The alphabetic principle is the understanding that written letters and letter groups represent speech sounds. Use one sound box per phoneme. The word <em>ship</em> has four letters and three phonemes, so the student places <strong>sh</strong>, <strong>i</strong>, and <strong>p</strong> in three boxes. In <em>slip</em>, the blend <strong>sl</strong> represents two phonemes and needs two boxes.</p>
        <ol class="refs">
          <li>Say a word and model how to segment it aloud. Students move one counter for each sound.</li>
          <li>Replace the counters with letters or letter groups the class has learned. Students blend the sounds to read the word.</li>
          <li>Dictate a new word with the same pattern. Students segment it, spell it, and read it back.</li>
          <li>Have students apply the pattern in a short decodable sentence, then discuss its meaning. Use a fresh word to check independent application.</li>
        </ol>
        <p class="literacy-note">Teach patterns in a planned sequence, review earlier patterns, and use student errors to decide what to model again. When a frequent word has an unexpected spelling, map the regular parts and explicitly teach the unexpected part.</p>
        <ul class="refs"><li><a href="https://ies.ed.gov/ncee/wwc/PracticeGuide/21">What Works Clearinghouse foundational reading skills practice guide</a></li></ul>
      </section>

      <section class="lesson subsection" aria-labelledby="literacy-case-title">
        <h2 id="literacy-case-title">Work Through a First-Grade Case</h2>
        <p>Mia has been taught short <em>a</em> and short <em>i</em>. Her teacher gathers three brief samples independently, without correcting during the check.</p>
        <table class="literacy-table literacy-case">
          <thead><tr><th scope="col">Task</th><th scope="col">Mia’s response</th></tr></thead>
          <tbody>
            <tr><th scope="row">Oral segmentation with no print</th><td>Correctly says all three phonemes in “sit,” “pin,” “map,” and “tap.”</td></tr>
            <tr><th scope="row">Read printed words</th><td>Reads <em>sat</em> and <em>map</em> accurately. Reads <em>sit</em> as “sat” and <em>pin</em> as “pan.”</td></tr>
            <tr><th scope="row">Spell dictated words</th><td>Spells “tap” and “pan” correctly. Writes <em>fat</em> for “fit” and <em>lap</em> for “lip.”</td></tr>
          </tbody>
        </table>
        <details class="literacy-reveal">
          <summary>Review the instructional decision</summary>
          <p>Mia segments individual sounds in the words sampled. She also uses short <em>a</em> successfully in the sampled words. Her repeated short-<em>i</em> substitutions in reading and spelling point to a need to connect /ĭ/ with <strong>i</strong> and distinguish it from /ă/ with <strong>a</strong>.</p>
          <p>After modeling /ĭ/ → <strong>i</strong>, have her build and read <em>pat</em> and <em>pit</em>, changing only the vowel tile. Then dictate a different pair for her to map and write. In a later check, ask her to read and spell new words with both vowels. Record whether she maps the medial sound accurately in each task and use the pattern to plan the next lesson.</p>
        </details>
      </section>

      ${elementaryReadingDepth("shared", "phonics")}
      ${literacyKnowledgeCheck("elementary-literacy-check")}

      <section class="lesson subsection" aria-labelledby="praxis-literacy-response">
        <h2 id="praxis-literacy-response">Praxis 5205 Constructed Response</h2>
        <p>Write a response to both tasks in about 10 minutes. Use Mia’s case above.</p>
        <ol class="refs">
          <li>Identify one priority need and use evidence from Mia’s oral and print tasks to explain your decision.</li>
          <li>Describe an explicit small-group routine suited to this need. Explain why it fits and how you would check independent transfer.</li>
        </ol>
        <details class="literacy-reveal">
          <summary>Reveal the Praxis model response and scoring check</summary>
          <p><strong>Task 1.</strong> Mia needs to apply the short-<em>i</em> sound–spelling correspondence in CVC words. She segments “sit” and “pin” accurately when she hears them, but reads <em>sit</em> as “sat” and writes <em>fat</em> for “fit.” The pattern appears when she has to connect the medial sound and letter in print.</p>
          <p><strong>Task 2.</strong> In a small group with the same need, I would say “pit,” model pushing a counter for each sound, and replace the middle counter with <strong>i</strong> while saying /ĭ/. Students would read <em>pit</em>, change <strong>i</strong> to <strong>a</strong> to read <em>pat</em>, then spell a different short-<em>i</em> word from dictation. Keeping the consonants fixed during the model draws attention to how changing the middle letter changes the sound. The next day I would record the medial vowel on fresh reading items such as <em>rid</em> and <em>mad</em> and fresh dictated items such as “hid” and “bag.” If <em>i</em> errors persist in either task, I would reteach and practice that direction of the sound–spelling connection.</p>
          <p><strong>Self-score.</strong> ETS uses a 0–3 rubric. Check that you answered both tasks, used accurate terminology, supported the diagnosis with specific evidence, and explained your teaching and assessment choices.</p>
        </details>
      </section>

      <section class="lesson subsection" aria-labelledby="nes-literacy-response">
        <h2 id="nes-literacy-response">NES 890 Foundational Skills Open Response</h2>
        <p>Write approximately 150–300 words. First read this separate classroom sample.</p>
        <p>In first grade, Luis correctly segments “ship” and “shop” orally. He reads <em>sun</em>, <em>mat</em>, and <em>dip</em> accurately. On a list with taught digraphs, he reads <em>shed</em> as “sed” and <em>mash</em> as “mass.” When asked to spell “shop,” he writes <em>sop</em>.</p>
        <ol class="refs">
          <li>Identify one foundational reading strength and one significant need. Cite specific evidence for each.</li>
          <li>Describe one instructional routine for the need and explain why it would help Luis.</li>
        </ol>
        <details class="literacy-reveal">
          <summary>Reveal the NES model response and scoring check</summary>
          <p>Luis shows strength in segmenting the individual sounds in words with the sound /sh/. He identifies each sound in “ship” and “shop” when no print is present. His most significant need in this sample is connecting the digraph <em>sh</em> to the single sound /sh/. He reads <em>shed</em> as “sed” and <em>mash</em> as “mass,” so the pattern occurs in both initial and final positions. His spelling <em>sop</em> for “shop” also shows difficulty representing /sh/ in print.</p>
          <p>I would model the correspondence with sound boxes. After saying “shop,” I would have Luis move three counters for the sounds he already hears. I would replace the first counter with a tile printed <strong>sh</strong> and have him blend the whole word. We would repeat the routine with <em>fish</em> to practice the digraph in final position. He would then read and spell new examples with known letters, such as <em>shut</em> and <em>dish</em>. This routine uses his oral segmentation strength to connect one phoneme to its two-letter spelling. Practicing in both positions helps him look for the letters together wherever the digraph appears.</p>
          <p><strong>Self-score.</strong> Use Pearson’s four criteria. Check that you fulfilled the prompt, applied foundational reading knowledge accurately, supported your claims with evidence, and explained how your routine addresses the need.</p>
        </details>
        <ul class="refs"><li><a href="https://www.ut.nesinc.com/Content/StudyGuide/SA_SG_CRI_890.htm">Pearson open-response directions and scoring information</a></li></ul>
      </section>
    </div>`;
}
