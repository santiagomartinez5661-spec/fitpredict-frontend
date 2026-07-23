import { useEffect } from 'react';
import './App.css';
import {useState,useEffect} from 'react';

function App() {
  const [age,setAge] = useState(25);
  const [gender,setGender] = useState('Male');
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(1.70);
  const [exercise, setExercise] = useState('');
  const [results, setResults] = useState(null);
  const [loading,setLoading] = useState(false);

  const handleCalculate = async () => {
    setLoading(true);
    const response = await fetch ('http://localhost:8000/calculate',{
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({age,gender,weight,height, exercise_description: exercise})
    });
    const data = await response.json();
    setResults(data);
    setLoading(false);
  };

  useEffect(() => {
  const handleScroll = () => {
    const title = document.querySelector('.hero h1');
    const subtitle = document.querySelector('.hero p');
    const scrollProgress = Math.min(window.scrollY / 300, 1);
    
    const opacity = 1 - scrollProgress;
    const translateY = -30 * scrollProgress;
    
    title.style.opacity = opacity;
    title.style.transform = `translateY(${translateY}px)`;
    subtitle.style.opacity = opacity;
    subtitle.style.transform = `translateY(${translateY}px)`;
  };
  
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
  return (
    <div className="app">

      {/* HERO BANNER */}
      <div className="hero">
        <h1>🏋️ FitPredict</h1>
        <p>Your AI-powered fitness & calorie analyzer</p>
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="main-content">

        {/* SIDEBAR */}
        <div className="sidebar">
          <h2>Your Data</h2>

          <div className='input-group'>
           <label>Age</label>
           <input type="number"placeholder='25' min="10" max="100" value={age} onChange={(e)=> setAge(Number(e.target.value))} />
          </div>

          <div className='input-group'>
            <label>Gender</label>
            <select value={gender} onChange={(e) => setGender(e.target.value)}>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          <div className='input-group'>
            <label>Weight (kg) </label>
            <input type='number' placeholder='70' min="30" max="300" value={weight} onChange= {(e) => setWeight(Number(e.target.value))}/>
          </div>

          <div className='input-group'>
            <label>Height (m) </label>
            <input type='number' placeholder='1.70' step = "0.01" min = "1.0" max = "2.5" value={height} onChange={(e) => setHeight(Number(e.target.value))} />
          </div>

          <div className='input-group'>
            <label>Describe your exercise today</label>
            <textarea placeholder='e.g: I ran for 30 minutes and did 20 minutes of weightlifting' value = {exercise} onChange={(e)=> setExercise(e.target.value)}/>
          </div>

          <button className='calculate-btn'onClick={handleCalculate}>{loading ? 'Calculating...' : 'Calculate'}</button>
          

        </div>

        {/* LADO DERECHO */}
        <div className="right-content">

          {/* INSTRUCCIONES */}
          <h2 className = "instruction-title">How to use FitPredict?</h2>
          <div className="instructions">
            <div className='steps'>
              <div className='step'>
                <span className='step-number'>1</span>
                <p>Enter your personal data in the sidebar - age, weight, height and gender.</p>
              </div>

              <div className='step'>
                <span className='step-number'>2</span>
                <p>Describe your exercise in the sidebar - what you did and how long.</p>
              </div>

              <div className='step'>
                <span className='step-number'>3</span>
                <p>Press Calculate to get your calories burned, BMR and TDEE.</p>
              </div>

              <div className='step'>
                <span className='step-number'>4</span>
                <p>Tell the AI what you ate today and get your deficit or surplus analysis.</p>
              
              </div>
            </div>
          </div>


          {/* CHAT */}
          <div className="chat">
            <div className='chat-header'>
              <span className='ai-icon'>🤖</span>
              <h2>AI Nutritionist</h2>
            </div>

            <div className='chat-messages'>
              <div className='messages ai-message'>
                <span className='ai-icon-small'>🤖</span>
                <div className='bubble'>
                  <p>Hi! I'm your AI nutritionist. Fill in your data and press Calculate to get started!</p>
                </div>
              </div>
            </div>

            <div className='chat-input'>
              <input type='text' placeholder='Tell me what you ate today :)'/>
              <button className='send-btn'>send</button>
            </div>
          </div>

            
        
          

        </div>
      </div>

      {/* FEATURE CARDS */}
      <div className="features">
        <h2 className='features-title'>What FitPredict can do for you?</h2>

        <div className='feature-cards'>
          <div className='feature-card'>
            <span>🔥</span>
            <h3>Calories Burned</h3>
            <p>Our AI model predicts exactly how many calories you burned based on your workout.</p>
          </div>

          <div className='feature-card'>
            <span>🧬</span>
            <h3>BMR & TDEE</h3>
            <p>Know your basal metabolic rate and total daily energy expenditure instantly</p>
          </div>

          <div className='feature-card'>
            <span>🍽️</span>
            <h3>Meal analysis</h3>
            <p>Tell the AI what you ate and get an instant calorie breakdown of your meals.</p>
          </div>

          <div className='feature-card'>
            <span>📊</span>
            <h3>Deficit or Surplus</h3>
            <p>Know exactly if you are in a caloric deficit or surplus and by how many calories.</p>
          </div>
        </div>
      </div>


      {/* VERSION */}
      <div className='version'>
        <p>FitPredict v1.0</p>
      </div>

      {/* FOOTER */}
      <div className="footer">
        <p>FitPredict © 2026 — Terms & Conditions</p>
      </div>

    </div>
  );
}

export default App;