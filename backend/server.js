import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const members = [
    {
        id: 1,
        name: "Anubhavi Jaiswal",
        role: "GDGC Organizer",
        organization: "GDGC VIT BHOPAL",
        photo: "https://res.cloudinary.com/startup-grind/image/upload/c_fill,w_250,h_250,g_center/c_fill,dpr_2.0,f_auto,g_center,q_auto:good/v1/gcs/platform-data-goog/avatars/anubhavi_jaiswal_TlBS3eD.jpg",
        skills: ["Leadership", "Community Building", "Event Management"],
        bio: "Passionate about building tech communities and fostering innovation among students.",
        location: "Bhopal"
    },
    {
        id: 2,
        name: "Akshay Kumar Mishra",
        role: "Technical Lead",
        organization: "GDGC VIT",
        photo: "https://res.cloudinary.com/startup-grind/image/upload/c_fill,w_250,h_250,g_center/c_fill,dpr_2.0,f_auto,g_center,q_auto:good/v1/gcs/platform-data-goog/avatars/akshay_kumar_mishra_n5BeD4F.jpg",
        skills: ["Full Stack Development", "Cloud Computing", "DevOps"],
        bio: "Technical enthusiast focused on building scalable solutions and mentoring developers.",
        location: "Vellore"
    },
    {
        id: 3,
        name: "Gagan Bhardwaj",
        role: "Technical Co-lead",
        organization: "GDGC VIT",
        photo: "https://res.cloudinary.com/startup-grind/image/upload/c_fill,w_250,h_250,g_center/c_fill,dpr_2.0,f_auto,g_center,q_auto:good/v1/gcs/platform-data-goog/avatars/gagan_bhardwaj_SJrWRqT.jpg",
        skills: ["Android Development", "Machine Learning", "UI/UX"],
        bio: "Android developer with a passion for creating intuitive mobile experiences.",
        location: "Vellore"
    },
    {
        id: 4,
        name: "Priyansh Chaudhary",
        role: "Non Technical Lead",
        organization: "GDG VIT",
        photo: "https://res.cloudinary.com/startup-grind/image/upload/c_fill,w_250,h_250,g_center/c_fill,dpr_2.0,f_auto,g_center,q_auto:good/v1/gcs/platform-data-goog/avatars/priyansh_chaudhary_jweS08M.png",
        skills: ["Marketing", "Content Creation", "Social Media"],
        bio: "Driving community engagement through creative content and strategic outreach.",
        location: "Vellore"
    },
    {
        id: 5,
        name: "Devanshi Sharma",
        role: "Non Technical Co-lead",
        organization: "GDGC VIT",
        photo: "https://res.cloudinary.com/startup-grind/image/upload/c_fill,w_250,h_250,g_center/c_fill,dpr_2.0,f_auto,g_center,q_auto:good/v1/gcs/platform-data-goog/avatars/devanshi_sharma_c3Qz49M.jpg",
        skills: ["Event Planning", "Public Relations", "Design"],
        bio: "Organizing impactful events and building strong community connections.",
        location: "Vellore"
    }
];

app.get('/', (req, res) => {
    res.json({
        message: 'GDGC Members API',
        status: 'Working',
        endpoints: {
            members: '/members',
            memberById: '/members/:id'
        }
    });
});

app.get('/members', (req, res) => {
    res.json(members);
});

app.get('/members/:id', (req, res) => {
    const member = members.find(m => m.id === parseInt(req.params.id));
    if (member) {
        res.json(member);
    } else {
        res.status(404).json({ error: 'Member not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
