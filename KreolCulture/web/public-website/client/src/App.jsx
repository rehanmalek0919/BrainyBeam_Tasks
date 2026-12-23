
import Header from "./components/Header";
import Footer from "./components/Footer";
import StoryFeed from "./pages/StoryFeed";
import StoryDetail from "./pages/StoryDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import "./App.css";

function App() {
    const path = window.location.pathname;

    if (path.startsWith("/dashboard")) {
        return <UserDashboard />;
    }

    let page;

    if (path === "/login") {
        page = <Login />;
    } else if (path === "/register") {
        page = <Register />;
    } else if (path.startsWith("/stories/")) {
        page = <StoryDetail />;
    } else {
        page = <StoryFeed />;
    }

    return (
        <>
            <Header />
            {page}
            <Footer />
        </>
    );
}

export default App;
