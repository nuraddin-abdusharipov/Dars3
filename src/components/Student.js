function Student(props) {
    return (
        <div className="student">
            <h2>{props.name}</h2>
            <p>Yoshi: {props.age} yosh</p>
            <p>Guruh: {props.chat}</p>
        </div>
    );
}

export default Student;