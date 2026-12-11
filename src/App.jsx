import { Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { BrewsProvider } from './context/BrewsContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import Layout from './components/layout/Layout.jsx';
import RequireAuth from './components/layout/RequireAuth.jsx';
import Home from './pages/Home.jsx';
import MyBrews from './pages/MyBrews.jsx';
import NewBrew from './pages/NewBrew.jsx';
import EditBrew from './pages/EditBrew.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import NotFound from './pages/NotFound.jsx';
import { ReviewEditorPage, TastingBoardPage } from './features/tastingBoard/index.js';

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrewsProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route
                path="brews"
                element={
                  <RequireAuth>
                    <MyBrews />
                  </RequireAuth>
                }
              />
              <Route
                path="brews/new"
                element={
                  <RequireAuth>
                    <NewBrew />
                  </RequireAuth>
                }
              />
              <Route
                path="brews/:id/edit"
                element={
                  <RequireAuth>
                    <EditBrew />
                  </RequireAuth>
                }
              />
              <Route path="tasting-board" element={<TastingBoardPage />} />
              <Route
                path="tasting-board/new"
                element={
                  <RequireAuth>
                    <ReviewEditorPage />
                  </RequireAuth>
                }
              />
              <Route
                path="tasting-board/:id/edit"
                element={
                  <RequireAuth>
                    <ReviewEditorPage />
                  </RequireAuth>
                }
              />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrewsProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
