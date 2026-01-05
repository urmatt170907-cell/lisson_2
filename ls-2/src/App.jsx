import { useState } from 'react';
import Counter from './components/Counter';
import Warning from './components/Warning';
import './App.css';

function App() {
    const ageLimit = 18;
    const [count, setCount] = useState(0);

    return (
        <div className="app">
            <div className="app-center">
                <h1>Счётчик</h1>

                <Counter
                    count={count}
                    setCount={setCount}
                    ageLimit={ageLimit}
                />

                <Warning
                    show={count >= ageLimit}
                    text="Больше вашего возраста увеличивать нельзя!"
                />
            </div>
        </div>
    );
}

export default App;
