function Counter({ count, setCount, ageLimit }) {

    const decrement = () => {
        if (count - 1 < 0) {
            alert('меньше 0 уменьшать нельзя!');
            return;
        }
        setCount(count - 1);
    };

    const increment = () => {
        setCount(count + 1);
    };

    return (
        <div className="counter">
            <button onClick={decrement}>−</button>
            <span className="count">{count}</span>
            <button onClick={increment}>+</button>
        </div>
    );
}

export default Counter;
