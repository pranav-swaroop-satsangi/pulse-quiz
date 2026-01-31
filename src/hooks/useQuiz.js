import { useReducer } from 'react';

const ACTIONS = {
  NAVIGATE_TO_SELECT: 'NAVIGATE_TO_SELECT',
  SELECT_SHEET: 'SELECT_SHEET',
  SUBMIT_ANSWER: 'SUBMIT_ANSWER',
  RESTART: 'RESTART'
};

const initialState = {
  status: 'START', // START | SELECTING | PLAYING | FINISHED
  activeSheet: null,
  currentIndex: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  lastAnswerCorrect: null
};

function quizReducer(state, action) {
  switch (action.type) {
    case ACTIONS.NAVIGATE_TO_SELECT:
      return { ...state, status: 'SELECTING' };

    case ACTIONS.SELECT_SHEET:
      return { 
        ...initialState, 
        status: 'PLAYING', 
        activeSheet: action.payload 
      };

    case ACTIONS.SUBMIT_ANSWER: {
      const { isCorrect, isLastQuestion } = action.payload;
      const newStreak = isCorrect ? state.streak + 1 : 0;
      
      return {
        ...state,
        score: isCorrect ? state.score + 10 : state.score,
        streak: newStreak,
        bestStreak: Math.max(state.bestStreak, newStreak),
        lastAnswerCorrect: isCorrect,
        currentIndex: isLastQuestion ? state.currentIndex : state.currentIndex + 1,
        status: isLastQuestion ? 'FINISHED' : 'PLAYING'
      };
    }

    case ACTIONS.RESTART:
      return { ...initialState, status: 'SELECTING' };

    default:
      return state;
  }
}

export function useQuiz(sheetsData) {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  const goToSelect = () => dispatch({ type: ACTIONS.NAVIGATE_TO_SELECT });
  
  const selectSheet = (sheetName) => {
    dispatch({ type: ACTIONS.SELECT_SHEET, payload: sheetName });
  };

  const submitAnswer = (selectedIndex, correctIndex) => {
    const isCorrect = selectedIndex === correctIndex;
    const isLastQuestion = state.currentIndex === sheetsData[state.activeSheet].length - 1;
    
    dispatch({ 
      type: ACTIONS.SUBMIT_ANSWER, 
      payload: { isCorrect, isLastQuestion } 
    });
  };

  const restart = () => dispatch({ type: ACTIONS.RESTART });

  return { state, goToSelect, selectSheet, submitAnswer, restart };
}