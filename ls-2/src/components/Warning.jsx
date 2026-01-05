function Warning({ show, text }) {
    if (!show) return null;

    return <p className="warning">{text}</p>;
}

export default Warning;
