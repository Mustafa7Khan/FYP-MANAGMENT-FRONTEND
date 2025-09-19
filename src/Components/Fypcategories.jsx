import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaGlobe, FaDesktop, FaBrain, FaCloud } from "react-icons/fa";

const FypCategories = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    {
      title: "Web-based Projects",
      icon: <FaGlobe className="icon-gradient" />,
      description:
        "This project category focuses on creating dynamic and interactive web-based solutions to address specific needs or challenges in organizations. The projects might include developing comprehensive web portals and other cross-platform solutions, designed with a focus on user experience and efficiency.",
      tools: "HTML, CSS, JavaScript, React JS, Angular JS, Flask, Django, Node, Express, MongoDB, SQL, Cassandra",
      supervisors: "Dr. Aamir Akbar, Dr. Aftab Ahmad, Dr. Ashraf Zia, Dr. Hashim Ali, Dr. Nazia, Dr. Rarim, Mr. Shehzad",
      link: "/coursera",
    },
    {
      title: "Desktop and Mobile Software Projects",
      icon: <FaDesktop className="icon-gradient" />,
      description:
        "This category allows students to develop mobile and desktop applications (or a full-fledged system) that cater to specific organizational needs or resolve certain issues. You might also be integrating these applications with AI or Cloud technologies to further enhance their functionality and versatility.",
      tools: "Java, Kotlin, Swift, Cloud technologies, AI, JavaScript, Web technologies",
      supervisors: "Dr. Ashraf Zia, Dr. Hashim Ali, Dr. Nazia, Mr. Shehzad",
      link: "/coursera",
    },
    {
      title: "AI-based Projects",
      icon: <FaBrain className="icon-gradient" />,
      description:
        "These projects primarily concentrate on harnessing the power of Artificial Intelligence (AI), Natural Language Processing (NLP), and Computer Vision (CV) for developing predictive models, chatbots, AI-powered games, or solving other complex issues.",
      tools: "TensorFlow, Keras, OpenCV, NLP libraries, Matlab, Python, C++",
      supervisors: "Dr. Aamir Akbar, Dr. Ashraf Zia, Dr. Maqsood Hayat, Dr. Nadeem Iqbal",
      link: "/coursera",
    },
    {
      title: "Networking, Cloud Computing & IoT Projects",
      icon: <FaCloud className="icon-gradient" />,
      description:
        "Projects can involve network design, traffic analysis, network security, or cloud-based applications. You can also integrate AI for processing Big Data collected from IoT devices, creating highly scalable and flexible applications.",
      tools: "AWS, Google and Azure Cloud, Raspberry Pi, Arduino, Machine Learning, Python",
      supervisors: "Dr. Aamir Akbar, Dr. Aftab Ahmad, Dr. Maqsood Hayat, Dr. Nadeem Iqbal, Dr. Rahim",
      link: "/coursera",
    },
  ];

  const filteredCategories = categories.filter((category) =>
    category.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <style>{`
        .icon-gradient {
          font-size: 3.5rem;
          background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline-block;
          margin-bottom: 0.8rem;
        }
        .card-gradient {
          background: linear-gradient(145deg, #e0e7ff, #f8faff);
          border-radius: 1rem;
          box-shadow: 0 10px 25px rgba(37, 117, 252, 0.15);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 2rem;
        }
        .card-gradient:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(37, 117, 252, 0.3);
        }
        .btn-outline-primary {
          border-width: 2px;
          font-weight: 600;
          padding: 0.6rem 1.2rem;
          border-radius: 50px;
          transition: background-color 0.3s ease, color 0.3s ease;
        }
        .btn-outline-primary:hover {
          background: linear-gradient(135deg, #6a11cb, #2575fc);
          border-color: transparent;
          color: white;
          box-shadow: 0 5px 15px rgba(37, 117, 252, 0.5);
        }
        .search-input {
          border-radius: 50px;
          padding-left: 2rem;
          font-size: 1.1rem;
          border: 2px solid #2575fc;
          box-shadow: 0 4px 10px rgba(37, 117, 252, 0.1);
          transition: box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .search-input:focus {
          box-shadow: 0 6px 20px rgba(37, 117, 252, 0.3);
          border-color: #6a11cb;
          outline: none;
        }
        h2 {
          font-weight: 900;
          font-size: 2.75rem;
          letter-spacing: 0.04em;
          background: linear-gradient(135deg, #6a11cb, #2575fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 0.5rem;
        }
        p.lead {
          font-size: 1.1rem;
          color: #555;
        }
        ul.supervisors-list li {
          margin-bottom: 0.3rem;
          font-weight: 600;
          color: #444;
        }
        @media (max-width: 767px) {
          h2 {
            font-size: 2rem;
          }
          .icon-gradient {
            font-size: 3rem;
          }
          .card-gradient {
            padding: 1.5rem;
          }
        }
      `}</style>

      <div className="container my-5">
        <div className="text-center mb-5 p-5 bg-light rounded shadow-sm">
          <h2>🚀 Project Categories</h2>
          <p className=" px-md-5 mx-auto" style={{ maxWidth: "700px" }}>
            Discover a variety of Final Year Project (FYP) categories designed to match your interests and skills.
            Each category includes a brief overview, recommended tools, and available supervisors to guide you.
            Use the search bar below to quickly find the perfect project category for you!
          </p>
          <hr className="w-25 mx-auto border-primary mt-4" />
        </div>

        <div className="mb-5 mx-auto" style={{ maxWidth: "600px" }}>
          <input
            type="text"
            className="form-control form-control-lg search-input shadow-sm"
            placeholder="🔍 Search for a project category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="row gy-4">
          {filteredCategories.length === 0 && (
            <p className="text-center text-muted fs-5">No categories found.</p>
          )}
          {filteredCategories.map((category, index) => (
            <div className="col-lg-6 col-md-12" key={index}>
              <div className="card card-gradient">
                <div className="text-center">
                  {category.icon}
                  <h5 className="text-primary fw-bold mt-3 mb-3">{category.title}</h5>
                </div>
                <p className="mb-3 text-secondary" style={{ flexGrow: 1 }}>{category.description}</p>
                <p><strong>Suggested Tools:</strong> <span className="text-dark">{category.tools}</span></p>
                <p><strong>Supervisors:</strong></p>
                <ul className="list-unstyled supervisors-list mb-4">
                  {category.supervisors.split(", ").map((supervisor, i) => (
                    <li key={i}>✔️ {supervisor}</li>
                  ))}
                </ul>
                <div className="text-center mt-auto">
                  <Link to={category.link} className="btn btn-outline-primary btn-sm">
                    📚 Explore Related Courses
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default FypCategories;
