/**
 * This file is the entry point for the React app, it sets up the root
 * element and renders the App component to the DOM.
 *
 * It is included in `src/index.html`.
 */

import { StrictMode } from "react";

import {
    createRoot,
    type Root
} from "react-dom/client";

import { BrowserRouter } from "react-router";

import {
    QueryClient,
    QueryClientProvider
} from "@tanstack/react-query";

import { Toaster } from "sonner";

import AuthProvider from "./context/AuthProvider";

import { App } from "./App";


const queryClient = new QueryClient({

    defaultOptions: {

        queries: {

            staleTime: 60 * 1000,

            retry: false,

            refetchOnWindowFocus: true

        }

    }

});


const elem = document.getElementById("root")!;


const app = (

    <StrictMode>

        <QueryClientProvider client={queryClient}>

            <BrowserRouter>

                <AuthProvider>

                    <App />

                    <Toaster
                        position="top-right"
                        richColors
                    />

                </AuthProvider>

            </BrowserRouter>

        </QueryClientProvider>

    </StrictMode>

);


type HotData = {
    root?: Root;
};

const hotData = import.meta.hot?.data as
    HotData | undefined;

const root = hotData
    ? (hotData.root ??= createRoot(elem))
    : createRoot(elem);

root.render(app);