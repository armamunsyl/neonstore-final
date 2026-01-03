import { createBrowserRouter } from "react-router"
import App from "../App";
import Layout from "../Layout/Layout";
import Navbar from "../Component/Navbar";
import { Children, Component } from "react";
import Home from "../Component/Home";
import Login from "../Component/Login";
import Register from "../Component/Register";
import MyProfile from "../Page/MyProfile";
import EsportsNews from "../Page/EsportsNews";
import GameDetails from "../Component/GameDetails";
import ErrorPage from "../Page/ErrorPage";
import PrivateRoute from "./PrivateRoute";
import ForgotPass from "../Page/ForgotPass";
import AllGames from "../Page/AllGames";
import PlayGames from "../Page/PlayGames";

const router = createBrowserRouter([
    {
        path: "/",
        Component: Layout,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: "/login",
                Component: Login,
            },
            {
                path: "/register",
                Component: Register,
            },
            {
                path: "/myprofile",
                Component: MyProfile,
            },
            {
                path: "/news",
                element: <PrivateRoute>
                    <EsportsNews></EsportsNews>
                </PrivateRoute>,
            },
            {
                path: "/all-games",
                Component: AllGames,
            },
            {
                path: "/play-games",
                element: <PrivateRoute>
                    <PlayGames></PlayGames>
                </PrivateRoute>,
            },
            {
                path: "/games/:id",
                element: <PrivateRoute>
                    <GameDetails></GameDetails>
                </PrivateRoute>
            },
            {
                path: "/forgotpass",
               Component: ForgotPass,
            }

        ]


    }
]);

export default router;
