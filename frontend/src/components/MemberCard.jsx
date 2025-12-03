import './MemberCard.css';

function MemberCard({ member }) {
  return (
    <div className="member-card">
      <div className="card-image">
        <img src={member.photo} alt={member.name} />
      </div>
      <div className="card-content">
        <h3>{member.name}</h3>
        <p className="role">{member.role}</p>
        <p className="organization">{member.organization}</p>
        <div className="skills">
          {member.skills.map((skill, i) => (
            <span key={i} className="skill-tag">{skill}</span>
          ))}
        </div>
        <p className="bio">{member.bio}</p>
      </div>
    </div>
  );
}

export default MemberCard;
