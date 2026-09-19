
    const text = document.getElementById("text");
    const voiceList = document.getElementById("voiceList");
    const rate = document.getElementById("rate");
    const pitch = document.getElementById("pitch");

    let synth = window.speechSynthesis;
    let voices = [];

    function loadVoices() {
      voices = synth.getVoices();
      voiceList.innerHTML = '';
      voices.forEach((voice, index) => {
        const option = document.createElement("option");
        option.textContent = ${voice.name} (${voice.lang});
        option.value = index;
        voiceList.appendChild(option);
      });
    }

    synth.onvoiceschanged = loadVoices;

    function speak() {
      if (synth.speaking) {
        synth.cancel();
      }
      const utter = new SpeechSynthesisUtterance(text.value);
      utter.voice = voices[voiceList.value];
      utter.rate = rate.value;
      utter.pitch = pitch.value;
      synth.speak(utter);
    }
function stop() {
      synth.cancel();
    }

    window.onload = loadVoices;