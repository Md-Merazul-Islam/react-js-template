import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="flex gap-4">
        <Link to="/login">
          <Button>Login</Button>
        </Link>
        <Button>Register</Button>
      </div>
    </div>
  );
}

export default Home;
