import { useEffect } from "react";

const ProtectedPage = () => {
  useEffect(() => {
    console.log("✅ ProtectedPage mounted");
  }, []);

  return (
    <div style={{ padding: "40px", fontSize: "24px" }}>
      🔒 Protected Page Loaded Successfully
    </div>
  );
};

export default ProtectedPage;



