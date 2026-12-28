import axios from "axios";
import { useState } from "react";

const PostJobForm = () => {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "https://alumni-network-platform-gem8.onrender.com/api/jobs",
        { title, company, description },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Job posted successfully");

      // clear form
      setTitle("");
      setCompany("");
      setDescription("");
    } catch (error) {
      alert("You are not allowed to post jobs");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Post a Job</h2>

      <input
        placeholder="Job Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Post Job</button>
    </form>
  );
};

export default PostJobForm;
