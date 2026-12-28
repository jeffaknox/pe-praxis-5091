"use strict";

const nes114PhysicalLabs = {
  particles: {
    title:"Compare Particle Arrangement",
    controls:[nes114LabChoice("State",[[0,"Solid"],[1,"Liquid"],[2,"Gas"]])],
    model([state]) {
      const arrangements=[
        Array.from({length:16},(_,i)=>[29+(i%4)*10,43+Math.floor(i/4)*12]),
        [[26,55],[36,58],[48,54],[62,58],[73,54],[29,68],[43,69],[54,66],[68,68],[77,67],[24,80],[35,78],[47,82],[58,78],[70,82],[81,80]],
        [[11,15],[32,19],[60,12],[85,23],[18,37],[45,33],[71,40],[89,48],[12,63],[32,50],[57,60],[77,63],[18,84],[39,79],[63,87],[88,83]]
      ][state];
      return {graphic:`<div class="nes114-lab-particle-box">${arrangements.map(([x,y])=>`<i style="left:${x}%;top:${y}%"></i>`).join("")}</div>`,
        summary:`All three drawings show the same 16 particles. ${["Solid particles are close together and vibrate around positions.","Liquid particles remain close, but move past one another and take the container’s shape.","Gas particles spread through the container. The particles themselves are not shown getting larger."][state]}`};
    }
  },
  change: {
    title:"Compare Evidence for Two Kinds of Change",
    controls:[nes114LabChoice("Observation",[[0,"Ice melts"],[1,"Water boils"],[2,"Iron rusts"],[3,"Salt dissolves in water"]])],
    model([choice]) {
      const [before,after,reason]=[
        ["Solid water","Liquid water","Water remains water, so melting is a physical change."],
        ["Liquid water","Water vapor","Bubbles can be a change of state. Water vapor is still water, so boiling is a physical change."],
        ["Iron exposed to air and moisture","Iron oxides","New chemical substances form. Rusting is a chemical change."],
        ["Salt and water","Saltwater mixture","The salt particles spread through the water. Evaporating the water can recover solid salt, so dissolving here is a physical change."]
      ][choice];
      return {graphic:nes114LabPath([before,after]),summary:reason};
    }
  },
  force: {
    title:"Balance Push and Friction",
    controls:[nes114LabChoice("Push to the right in newtons",[0,2,4,6,8,10],3),
      nes114LabChoice("Friction to the left in newtons",[0,2,4,6],1)],
    model([push,friction]) {
      const net=push-friction;
      return {graphic:nes114LabBars([["Push right",push,`${push} N`],["Opposing friction",friction,`${friction} N`]],10),
        summary:`In this simplified snapshot of a cart already moving right, the net force is ${Math.abs(net)} N${net ? (net>0?" to the right":" to the left"):""}. ${net===0?"Its motion does not change at that moment.":net>0?"It speeds up at that moment.":"It slows at that moment."}`};
    }
  },
  ramp: {
    title:"Trade Force for Distance",
    controls:[nes114LabChoice("Ramp length in meters",[2,3,4,5,6],1),
      nes114LabChoice("Load weight in newtons",[12,18,24,30],2)],
    model([length,weight]) {
      const required=weight/length;
      return {graphic:nes114LabBars([["Ramp length",length,`${length} m`],["Ideal pull",required,`${nes114LabNumber(required)} N`]],15),
        summary:`Raise a ${weight} N load by the same 1 m height. An ideal friction-free ramp length of ${length} m requires a steady pull of ${nes114LabNumber(required)} N, with ${weight} joules transferred. In class, friction can increase the actual force needed.`};
    }
  },
  light: {
    title:"Compare Paths of Light",
    controls:[nes114LabChoice("Material in the path",[[0,"Mirror"],[1,"Water at an angled boundary"],[2,"Opaque dark card"],[3,"Clear flat pane"]])],
    model([material]) {
      const facts=[
        ["Incoming ray","Reflects at surface","Outgoing ray","Reflection changes direction; in this ideal model the reflected and incident angles relative to the normal are equal."],
        ["Incoming ray in air","Refracts at boundary","Ray in water","At an angle from air into water, the light ray bends toward the normal. Its speed changes as it enters the new material."],
        ["Incoming ray","Mostly absorbed or reflected","Less light behind card","An opaque card blocks direct paths, producing a shadow on a screen behind it."],
        ["Incoming ray","Most light transmitted","Ray exits pane","A transparent pane transmits much of the light. Some may reflect or be absorbed, and refraction can shift the path."]
      ][material];
      return {graphic:nes114LabPath(facts.slice(0,3)),summary:facts[3]};
    }
  },
  sound: {
    title:"Change Pitch and Amplitude Independently",
    controls:[nes114LabChoice("Vibration frequency",[[220,"220 Hz"],[330,"330 Hz"],[440,"440 Hz"],[660,"660 Hz"]],1),
      nes114LabChoice("Relative amplitude",[[1,"Small"],[2,"Medium"],[3,"Large"]],1)],
    action:"Play a short test tone",
    model([frequency,amplitude]) {
      const cycles=frequency/110;
      const path=Array.from({length:121},(_,i)=>`${100*i/120}% ${50-10*amplitude*Math.sin((i/120)*cycles*2*Math.PI)}%`).join(",");
      return {graphic:`<div class="nes114-lab-wave"><i style="clip-path:polygon(0 50%,${path},100% 50%)"></i></div>`,
        summary:`Frequency: ${frequency} vibrations per second. Relative amplitude: ${amplitude} of 3. More closely spaced oscillations correspond to higher pitch. Increasing amplitude at the same frequency makes the tone louder relative to this model. Audio is optional.`};
    },
    play([frequency,amplitude]) {
      const AudioDevice=window.AudioContext || window.webkitAudioContext;
      if (!AudioDevice) return Promise.reject(new Error("Audio unavailable"));
      const context=new AudioDevice();
      return context.resume().then(()=>{
        const oscillator=context.createOscillator(), gain=context.createGain(), time=context.currentTime;
        oscillator.frequency.value=frequency;
        gain.gain.setValueAtTime(0,time);
        gain.gain.linearRampToValueAtTime(.015*amplitude,time+.035);
        gain.gain.exponentialRampToValueAtTime(.001,time+.36);
        oscillator.connect(gain).connect(context.destination);
        oscillator.onended=()=>context.close();
        oscillator.start(time);
        oscillator.stop(time+.39);
      }).catch(error=>{ if(context.state!=="closed") context.close(); throw error; });
    }
  },
  branches: {
    title:"Compare Series and Parallel Paths",
    controls:[nes114LabChoice("Wiring",[[0,"One series path"],[1,"Two parallel branches"]],1),
      nes114LabChoice("Switch A",[[0,"Closed"],[1,"Open"]]),
      nes114LabChoice("Switch B",[[0,"Closed"],[1,"Open"]])],
    model([parallel,openA,openB]) {
      const a=parallel?!openA:!openA&&!openB, b=parallel?!openB:!openA&&!openB;
      const status=value=>value?"On":"Off";
      return {graphic:nes114LabCards([["Wiring",parallel?"Two parallel paths":"One series path"],["Bulb A",status(a)],["Bulb B",status(b)]]),
        summary:`Bulb A is ${status(a).toLowerCase()}; bulb B is ${status(b).toLowerCase()}. ${parallel?"Each branch has its own route to the battery. A closed branch can still conduct when the other opens.":"Both bulbs use the same route. Opening either switch interrupts the whole series path."}`};
    }
  },
  energy: {
    title:"Trace Energy Through an Everyday System",
    controls:[nes114LabChoice("System",[[0,"Flashlight"],[1,"Wind-up toy"],[2,"Cart released from a ramp"],[3,"Spoon in warm water"]])],
    model([i]) {
      const cases=[
        [["Energy stored chemically","Electrical transfer","Light and warming"],"The battery stores energy chemically. An electric circuit transfers energy to the device and the surroundings receive light and thermal energy."],
        [["Energy stored in spring","Moving mechanism","Sound and warming"],"The wound spring releases stored energy into moving parts. Some transfers to the air and surfaces as sound and warming."],
        [["Raised cart","Moving cart","Wheels and track warm"],"The cart–Earth system begins with stored gravitational energy. As the cart moves and slows, energy transfers into motion and then to surrounding materials."],
        [["Warmer water","Metal spoon","Cooler surroundings"],"Thermal energy transfers from hotter to cooler. The spoon conducts energy; water can also move, carrying energy by convection."]
      ][i];
      return {graphic:nes114LabPath(cases[0]),summary:cases[1]};
    }
  }
};
