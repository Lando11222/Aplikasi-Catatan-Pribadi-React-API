import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "../pages/HomePage";
import NoteForm from "./NoteForm";
import NoteDetail from "../pages/NoteDetail";
import {
  getActiveNotes,
  addNote,
  archiveNote,
  unarchiveNote,
  deleteNote,
  putAccessToken,
  getUserLogged,
} from "../utils/network-data";
import ArchivedPage from "../pages/ArchivedPage";
import NotFoundPage from "../pages/NotFoundPage";
import RegisterPage from "../pages/RegisterPage";
import LoginPage from "../pages/LoginPage";
import { ThemeContext } from "../contexts/ThemeContext";
import { LanguageContext } from "../contexts/LanguageContext";
import { FiLogOut } from "react-icons/fi";

class NoteApp extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      notes: [],
      loading: true,
      user: null,
    };

    this.onAddNote = this.onAddNote.bind(this);
    this.onArchive = this.onArchive.bind(this);
    this.onUnarchive = this.onUnarchive.bind(this);
    this.onDelete = this.onDelete.bind(this);
    this.fetchNotes = this.fetchNotes.bind(this);
    this.setUser = this.setUser.bind(this);
    this.logout = this.logout.bind(this);
  }

  async componentDidMount() {
    const token = localStorage.getItem("accessToken");
    if (token) {
      putAccessToken(token);
      try {
        const { data } = await getUserLogged();
        this.setState({ user: data });
      } catch {
        localStorage.removeItem("accessToken");
      }
    }
    await this.fetchNotes();
  }

  setUser(user) {
    this.setState({ user });
  }

  logout() {
    localStorage.removeItem("accessToken");
    this.setState({ user: null });
  }

  async fetchNotes() {
    try {
      const { error, data } = await getActiveNotes();
      if (!error) {
        this.setState({ notes: data });
      }
    } catch (err) {
      console.error(err);
    } finally {
      this.setState({ loading: false });
    }
  }

  async onAddNote({ title, body }) {
    await addNote({ title, body });
    this.fetchNotes();
  }

  async onArchive(id) {
    await archiveNote(id);
    this.fetchNotes();
  }

  async onUnarchive(id) {
    await unarchiveNote(id);
    this.fetchNotes();
  }

  async onDelete(id) {
    await deleteNote(id);
    this.fetchNotes();
  }

  render() {
    if (this.state.loading) return <p>Loading...</p>;

    return (
      <LanguageContext.Consumer>
        {({ language, toggleLanguage }) => (
          <div>
            <header>
              <h1>{language === "id" ? "Aplikasi Catatan" : "My Notes App"}</h1>

              <button onClick={toggleLanguage}>
                {language === "id" ? "EN" : "ID"}
              </button>

              {this.context && (
                <button onClick={this.context.toggleTheme}>
                  {this.context.theme === "light" ? "🌙 " : "☀️ "}
                </button>
              )}

              {this.state.user && (
                <div className="userInfo">
                  <span>{this.state.user.name}</span>
                  <button className="logout-btn" onClick={this.logout}>
                    <FiLogOut /> {language === "id" ? "Keluar" : "Logout"}
                  </button>
                </div>
              )}
            </header>

            <Routes>
              <Route
                path="/"
                element={
                  this.state.user ? (
                    <HomePage
                      notes={this.state.notes}
                      onArchive={this.onArchive}
                      onUnarchive={this.onUnarchive}
                      onDelete={this.onDelete}
                      language={language}
                    />
                  ) : (
                    <Navigate to="/login" />
                  )
                }
              />
              <Route
                path="/register"
                element={
                  <RegisterPage setUser={this.setUser} language={language} />
                }
              />
              <Route
                path="/login"
                element={
                  <LoginPage setUser={this.setUser} language={language} />
                }
              />
              <Route
                path="/notes/new"
                element={
                  this.state.user ? (
                    <NoteForm addNote={this.onAddNote} language={language} />
                  ) : (
                    <Navigate to="/login" />
                  )
                }
              />
              <Route
                path="/notes/:id"
                element={
                  this.state.user ? (
                    <NoteDetail notes={this.state.notes} language={language} />
                  ) : (
                    <Navigate to="/login" />
                  )
                }
              />
              <Route
                path="/archives"
                element={
                  this.state.user ? (
                    <ArchivedPage
                      notes={this.state.notes.filter((note) => note.archived)}
                      onDelete={this.onDelete}
                      onUnarchive={this.onUnarchive}
                      language={language}
                    />
                  ) : (
                    <Navigate to="/login" />
                  )
                }
              />
              <Route path="*" element={<NotFoundPage language={language} />} />
            </Routes>
          </div>
        )}
      </LanguageContext.Consumer>
    );
  }
}

NoteApp.contextType = ThemeContext;

export default NoteApp;
