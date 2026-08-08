/* VoiceHub AI - Interactive CRM Pipeline & Call Simulation */

document.addEventListener('DOMContentLoaded', () => {
  const pipelineCards = document.querySelectorAll('.lead-card-item');
  const pipelineCols = document.querySelectorAll('.pipeline-col');

  pipelineCards.forEach(card => {
    // Stage advance button on click
    const moveBtn = card.querySelector('.btn-move-stage');
    if (moveBtn) {
      moveBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        advanceLeadStage(card);
      });
    }
  });

  function advanceLeadStage(card) {
    const parentCol = card.closest('.pipeline-col');
    const colsArray = Array.from(pipelineCols);
    const currentIndex = colsArray.indexOf(parentCol);

    if (currentIndex >= 0 && currentIndex < colsArray.length - 1) {
      colsArray[currentIndex + 1].appendChild(card);
      updatePipelineCounts();
    }
  }

  function updatePipelineCounts() {
    pipelineCols.forEach(col => {
      const countBadge = col.querySelector('.col-count');
      const cardCount = col.querySelectorAll('.lead-card-item').length;
      if (countBadge) {
        countBadge.textContent = cardCount;
      }
    });
  }

  // Interactive AI Audio Player Simulator
  const playAudioBtn = document.querySelector('#play-ai-call');
  const audioWaveVisual = document.querySelector('#call-wave-visual');
  const audioStatusText = document.querySelector('#audio-status-text');

  if (playAudioBtn && audioWaveVisual) {
    let isPlaying = false;
    playAudioBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      if (isPlaying) {
        playAudioBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg> Pause Call Recording`;
        audioWaveVisual.classList.add('waveform-pulse');
        if (audioStatusText) audioStatusText.textContent = "AI Agent: Qualifying Buyer Requirements...";
      } else {
        playAudioBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg> Play Call Sample`;
        audioWaveVisual.classList.remove('waveform-pulse');
        if (audioStatusText) audioStatusText.textContent = "Click play to listen to real-time AI conversation audio";
      }
    });
  }
});
