


const Testing = () => {


    return (
        <div className="Testing">
          <h1>Testing</h1>
          {[...Array(10).keys()].map((_, val) => {
            return <span> {val} </span>
          })}
        </div>
      );
}

export default Testing;
