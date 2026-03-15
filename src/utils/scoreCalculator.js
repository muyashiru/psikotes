export const calculateScore = (questions, answers) => {
  let correct = 0;
  let wrong = 0;
  let unanswered = 0;
  
  const detailedResults = questions.map(q => {
    const userAnswer = answers[q.id];
    let isCorrect = false;
    
    if (!userAnswer) {
      unanswered++;
    } else if (userAnswer === q.jawaban) {
      correct++;
      isCorrect = true;
    } else {
      wrong++;
    }
    
    return {
      ...q,
      userAnswer,
      isCorrect
    };
  });
  
  const maxScore = questions.length;
  const percentage = maxScore === 0 ? 0 : Math.round((correct / maxScore) * 100);
  
  let interpretation = "";
  if (percentage >= 90) {
    interpretation = "Sangat Baik — Anda siap menghadapi psikotes!";
  } else if (percentage >= 75) {
    interpretation = "Baik — Pertahankan dan terus berlatih.";
  } else if (percentage >= 60) {
    interpretation = "Cukup — Perlu latihan lebih banyak.";
  } else {
    interpretation = "Perlu Peningkatan — Fokus pada materi yang masih lemah.";
  }
  
  return {
    correct,
    wrong,
    unanswered,
    maxScore,
    percentage,
    interpretation,
    detailedResults
  };
};
