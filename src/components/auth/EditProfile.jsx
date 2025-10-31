import { useState } from 'react'; // Only import useState

export default function EditProfile() {
  const [name, setName] = useState("");
  const [profilePicture, setProfilePicture] = useState(null);

  // Handle file input for profile picture
  const handleProfilePictureChange = (e) => {
    setProfilePicture(e.target.files[0]);
  };

  const handleSaveChanges = () => {
    // Handle save functionality here
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>Edit Profile</h2>
      <div>
        <label>Name: </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          style={{ padding: "10px", width: "100%" }}
        />
      </div>
      <div style={{ marginTop: "15px" }}>
        <label>Profile Picture: </label>
        <input
          type="file"
          onChange={handleProfilePictureChange}
          style={{ padding: "10px", width: "100%" }}
        />
      </div>
      <button
        onClick={handleSaveChanges}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#28a745",
          color: "white",
          borderRadius: "5px",
          border: "none",
        }}
      >
        Save Changes
      </button>
    </div>
  );
}
