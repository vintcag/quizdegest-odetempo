
    document.getElementById("quizForm").addEventListener("submit", function(event) {
      event.preventDefault();
      const form = event.target;
      const formData = new FormData(form);
      let score = 0;

      for (let value of formData.values()) {
        score += parseInt(value);
      }

      let resultText = "";

      if (score <= 10) {
        resultText = `
          <h2>🚨 Gestão de tempo em crise!</h2>
          <p>Você está enfrentando sérios desafios com seu tempo. Que tal começar com passos simples?</p>
          <ul>
            <li>Defina 3 tarefas principais por dia.</li>
            <li>Use alarme ou timer (Técnica Pomodoro).</li>
            <li>Experimente escrever sua rotina no papel.</li>
          </ul>
        `;
      } else if (score <= 17) {
        resultText = `
          <h2>⚙️ Você está tentando, mas precisa ajustar</h2>
          <p>Você já tem boas intenções! Vamos evoluir sua organização.</p>
          <ul>
            <li>Use um planner digital ou físico.</li>
            <li>Reveja suas prioridades (urgente vs importante).</li>
            <li>Reserve tempo fixo para foco e descanso.</li>
          </ul>
        `;
      } else {
        resultText = `
          <h2>🚀 Você está mandando bem!</h2>
          <p>Continue com os bons hábitos! Agora é hora de refinar.</p>
          <ul>
            <li>Otimize sua rotina com blocos de tempo.</li>
            <li>Evite excesso de multitarefa.</li>
            <li>Compartilhe suas estratégias com os colegas!</li>
          </ul>
        `;
      }

      const resultDiv = document.getElementById("result");
      resultDiv.innerHTML = resultText;
      resultDiv.style.display = "block";
    });