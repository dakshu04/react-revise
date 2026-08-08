
const Card = ({title = "Default Title"}) => {
    console.log(title)
    return (
        <>
            <img 
                src="https://img.magnific.com/free-vector/realistic-credit-card-design_23-2149126091.jpg?semt=ais_test_b&w=740&q=80" 
                alt="Card photo" 
            />
            <h1 className="text-2xl bg-green-500 rounded">{title}</h1>
            <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
        </>
    );
};

export default Card;