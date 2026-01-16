import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Storage, QuizAPI, ProgressAPI } from '../services/api';
import Icon from '../components/Icon';
import Header from '../components/Header';

const Quiz = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [stage, setStage] = useState('loading');
  const [subject, setSubject] = useState(null);
  const [userProgress, setUserProgress] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [quizData, setQuizData] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [showCorrections, setShowCorrections] = useState(false);

  useEffect(() => {
    initQuiz();
  }, []);

  const initQuiz = async () => {
    const user = Storage.getCurrentUser();
    if (!user) {
      navigate('/');
      return;
    }
    setCurrentUser(user);

    const subjectId = sessionStorage.getItem('selectedSubject');
    if (!subjectId) {
      navigate('/dashboard');
      return;
    }

    try {
      const subjectData = await QuizAPI.getSubjectDetails(subjectId);
      const progressData = await ProgressAPI.getUserProgress(user.userId, subjectId);
      
      setSubject(subjectData);
      setUserProgress(progressData);
      setStage('levels');
    } catch (error) {
      console.error('Error:', error);
      alert('Erreur: ' + error.message);
      navigate('/dashboard');
    }
  };

  const startQuiz = async (levelNum) => {
    setStage('loading');
    try {
      const quiz = await QuizAPI.startQuiz(subject.subject_id, levelNum);
      setQuizData(quiz);
      setSelectedLevel(levelNum);
      setCurrentQuestion(0);
      setAnswers({});
      setStage('quiz');
    } catch (error) {
      alert('Erreur: ' + error.message);
      setStage('levels');
    }
  };

  const submitQuiz = async () => {
    const answeredCount = Object.keys(answers).length;
    if (answeredCount < quizData.total_questions) {
      if (!window.confirm(`Vous avez répondu à ${answeredCount}/${quizData.total_questions} questions.\nVoulez-vous vraiment soumettre ?`)) {
        return;
      }
    }

    setStage('loading');
    try {
      const resultData = await QuizAPI.submitQuiz(subject.subject_id, selectedLevel, answers);
      setResult(resultData);
      setStage('result');
    } catch (error) {
      alert('Erreur: ' + error.message);
      setStage('quiz');
    }
  };

  const retryQuiz = () => {
    startQuiz(selectedLevel);
  };

  const nextLevel = () => {
    if (result.next_level_unlocked) {
      startQuiz(result.next_level_unlocked);
    }
  };

  const backToLevels = async () => {
    try {
      const progressData = await ProgressAPI.getUserProgress(currentUser.userId, subject.subject_id);
      setUserProgress(progressData);
      setStage('levels');
    } catch (error) {
      setStage('levels');
    }
  };

  if (stage === 'loading') {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {stage === 'levels' && (
          <LevelsView 
            subject={subject} 
            userProgress={userProgress} 
            onStartLevel={startQuiz}
            navigate={navigate}
          />
        )}
        {stage === 'quiz' && (
          <QuizView 
            quizData={quizData}
            currentQuestion={currentQuestion}
            setCurrentQuestion={setCurrentQuestion}
            answers={answers}
            setAnswers={setAnswers}
            onSubmit={submitQuiz}
          />
        )}
        {stage === 'result' && (
          <ResultView 
            result={result}
            showCorrections={showCorrections}
            setShowCorrections={setShowCorrections}
            onRetry={retryQuiz}
            onNextLevel={nextLevel}
            onBackToLevels={backToLevels}
          />
        )}
      </main>
    </div>
  );
};

const LoadingScreen = () => (
  <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
    <div className="text-white text-center">
      <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-xl">Chargement...</p>
    </div>
  </div>
);

const LevelsView = ({ subject, userProgress, onStartLevel, navigate }) => (
  <div>
    <div className="bg-white rounded-3xl shadow-2xl p-6 mb-6 text-center">
      <h1 className="text-3xl font-bold mb-2">{subject.subject_name}</h1>
      <p className="text-gray-600">Choisissez un niveau pour commencer</p>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-6">
      {subject?.levels?.map(level => {
        const isUnlocked = (userProgress?.current_level || 1) >= level.level_number;
        const isCompleted = userProgress?.levels_completed?.includes(level.level_number) || false;
        const levelScore = userProgress?.scores ? userProgress.scores[level.level_number.toString()] : null;

        return (
          <div
            key={level.level_number}
            onClick={() => isUnlocked && onStartLevel(level.level_number)}
            className={`bg-white rounded-xl p-4 shadow-lg transition-all ${
              isUnlocked 
                ? 'cursor-pointer hover:scale-105 hover:shadow-xl' 
                : 'opacity-50 cursor-not-allowed'
            } ${isCompleted ? 'border-2 border-green-500' : ''}`}
          >
            <div className="flex justify-between items-start mb-3">
              <div className={`text-lg font-bold ${isUnlocked ? 'text-indigo-600' : 'text-gray-400'}`}>
                {isUnlocked ? `Niveau ${level.level_number}` : '🔒'}
              </div>
              {isCompleted && (
                <div className="bg-green-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                  <Icon name="check" size={16} />
                </div>
              )}
            </div>
            <div className="text-xs text-gray-600 mb-1">{level.difficulty}</div>
            <div className="text-xs text-gray-600 mb-3">{level.questions.length} questions</div>
            {levelScore && (
              <div className={`text-sm font-bold ${levelScore.passed ? 'text-green-600' : 'text-red-600'}`}>
                {levelScore.score}/20
              </div>
            )}
          </div>
        );
      })}
    </div>

    <div className="text-center">
      <button
        onClick={() => navigate('/dashboard')}
        className="bg-white text-indigo-600 font-semibold px-6 py-2 rounded-xl hover:shadow-xl transition-all"
      >
        ← Retour
      </button>
    </div>
  </div>
);

const QuizView = ({ quizData, currentQuestion, setCurrentQuestion, answers, setAnswers, onSubmit }) => {
  const question = quizData.questions[currentQuestion];
  const totalQuestions = quizData.total_questions;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl p-4 shadow-lg mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-gray-600">
            Question {currentQuestion + 1}/{totalQuestions}
          </span>
          <span className="text-xs font-semibold text-indigo-600">
            {answeredCount}/{totalQuestions} répondues
          </span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-6 mb-4">
        <div className="mb-4">
          <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold">
            Question {currentQuestion + 1}
          </span>
        </div>
        <h2 className="text-lg font-bold mb-6 text-gray-800">{question.question}</h2>
        
        <div className="space-y-3">
          {question.options.map(option => (
            <div
              key={option.id}
              onClick={() => setAnswers({ ...answers, [question._id]: option.id })}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                answers[question._id] === option.id
                  ? 'border-indigo-600 bg-indigo-50 shadow-lg'
                  : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm ${
                  answers[question._id] === option.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {option.id}
                </div>
                <span className="text-sm">{option.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
          className="bg-white text-gray-700 font-semibold px-5 py-2 rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
        >
          ← Précédent
        </button>
        
        {currentQuestion < totalQuestions - 1 ? (
          <button
            onClick={() => setCurrentQuestion(currentQuestion + 1)}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-6 py-2 rounded-xl hover:shadow-xl transition-all text-sm"
          >
            Suivant →
          </button>
        ) : (
          <button
            onClick={onSubmit}
            className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold px-6 py-2 rounded-xl hover:shadow-xl transition-all text-sm"
          >
            Terminer ✓
          </button>
        )}
      </div>
    </div>
  );
};

const ResultView = ({ result, showCorrections, setShowCorrections, onRetry, onNextLevel, onBackToLevels }) => {
  const passed = result.passed;
  const percentage = parseFloat(result.percentage);

  return (
    <div className="max-w-5xl mx-auto">
      <div className={`bg-white rounded-3xl shadow-2xl p-8 mb-6 text-center ${
        passed ? 'border-4 border-green-500' : 'border-4 border-red-500'
      }`}>
        <div className="text-6xl mb-4">{passed ? '🎉' : '😔'}</div>
        <h1 className="text-3xl font-bold mb-3">
          {passed ? 'Félicitations !' : 'Continuez à vous entraîner !'}
        </h1>
        <div className={`text-5xl font-bold mb-4 ${passed ? 'text-green-600' : 'text-red-600'}`}>
          {result.score}/{result.total_questions}
        </div>
        <div className="text-xl text-gray-600 mb-2">{percentage}%</div>
        <div className="text-sm text-gray-600">
          Score de passage: {result.passing_score}/{result.total_questions}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        <button
          onClick={onRetry}
          className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-3 rounded-xl hover:shadow-xl transition-all"
        >
          🔄 Réessayer
        </button>
        {passed && result.next_level_unlocked && (
          <button
            onClick={onNextLevel}
            className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-3 rounded-xl hover:shadow-xl transition-all"
          >
            Niveau suivant →
          </button>
        )}
        <button
          onClick={onBackToLevels}
          className="bg-white text-indigo-600 font-bold py-3 rounded-xl hover:shadow-xl transition-all"
        >
          ← Tous les niveaux
        </button>
      </div>

      <div className="text-center mb-4">
        <button
          onClick={() => setShowCorrections(!showCorrections)}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-6 py-3 rounded-xl hover:shadow-xl transition-all"
        >
          {showCorrections ? 'Masquer' : 'Voir'} les corrections
        </button>
      </div>

      {showCorrections && (
        <div className="space-y-4">
          {result.corrections.map((correction, index) => (
            <div 
              key={index}
              className={`bg-white rounded-xl p-5 shadow-lg border-2 ${
                correction.is_correct ? 'border-green-500' : 'border-red-500'
              }`}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold">Question {index + 1}</span>
                <span className={`font-bold text-sm ${correction.is_correct ? 'text-green-600' : 'text-red-600'}`}>
                  {correction.is_correct ? '✓ Correct' : '✗ Incorrect'}
                </span>
              </div>
              <p className="mb-3">{correction.question}</p>
              <div className="space-y-2">
                {correction.options.map(option => (
                  <div
                    key={option.id}
                    className={`p-3 rounded-lg border-2 text-sm ${
                      option.is_correct
                        ? 'bg-green-50 border-green-500'
                        : option.id === correction.user_answer
                        ? 'bg-red-50 border-red-500'
                        : 'border-gray-200'
                    }`}
                  >
                    <strong>{option.id}.</strong> {option.text}
                    {option.is_correct && ' ✓'}
                    {option.id === correction.user_answer && !option.is_correct && ' (Votre réponse)'}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Quiz;