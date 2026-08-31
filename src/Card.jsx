import profilePic from './assets/profile.jpg'

function Card() {

    return(
        <div className="card">
            <img className="card-img" src={profilePic} alt="Profile Picture"></img>
            <h2 className="card-title">Lexter</h2>
            <p className="card-txt">I am a IT student and I love coding, networking, and ethical hacking.</p>
        </div>
    );
}

export default Card