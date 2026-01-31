export default function About() {
  return (
    <div style={pageWrapper}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>🚀 About This Project</h1>

        <p style={textStyle}>
          This project is a <b>MERN Stack</b> (MongoDB, Express, React, Node.js)
          learning application built by students.
        </p>

        <p style={textStyle}>
          It demonstrates <b>CRUD operations</b>, frontend–backend communication,
          and database integration in a clean, beginner-friendly way.
        </p>

        <div style={tagContainer}>
          <span style={tag}>MongoDB</span>
          <span style={tag}>Express</span>
          <span style={tag}>React</span>
          <span style={tag}>Node.js</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const pageWrapper = {
  minHeight: "70vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const cardStyle = {
  maxWidth: "650px",
  background: "white",
  padding: "35px",
  borderRadius: "16px",
  boxShadow: "0 15px 35px rgba(0,0,0,0.12)",
  borderTop: "6px solid #43cea2",
};

const titleStyle = {
  marginBottom: "20px",
  color: "#185a9d",
};

const textStyle = {
  fontSize: "17px",
  lineHeight: "1.7",
  color: "#444",
  marginBottom: "15px",
};

const tagContainer = {
  marginTop: "20px",
};

const tag = {
  display: "inline-block",
  padding: "6px 14px",
  marginRight: "10px",
  marginBottom: "10px",
  borderRadius: "20px",
  background: "linear-gradient(135deg, #43cea2, #185a9d)",
  color: "white",
  fontSize: "14px",
};
