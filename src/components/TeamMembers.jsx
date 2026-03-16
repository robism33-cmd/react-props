import "./TeamMembers.css";

function TeamMembers() {
  return (
    <div className="team-container">
      <h1>Our Team</h1>
      <div className="team-member">
        <h2>Anna Smith</h2>
        <p>Frontend Developer</p>
        <p>anna@email.com</p>
        <button>Contact</button>
      </div>
      <div className="team-member">
        <h2>John Doe</h2>
        <p>Backend Developer</p>
        <p>john@email.com</p>
        <button>Contact</button>
      </div>
      <div className="team-member">
        <h2>Lisa Brown</h2>
        <p>UI Designer</p>
        <p>lisa@email.com</p>
        <button>Contact</button>
      </div>
      <div className="team-member">
        <h2>Mike Taylor</h2>
        <p>Project Manager</p>
        <p>mike@email.com</p>
        <button>Contact</button>
      </div>
    </div>
  );
}

export default TeamMembers;
