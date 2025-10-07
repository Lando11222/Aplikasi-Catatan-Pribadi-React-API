import React from "react";
import { useNavigate } from "react-router-dom";
import { addNote } from "../utils/network-data";
import { LanguageContext } from "../contexts/LanguageContext";

function NoteFormWrapper(props) {
  const navigate = useNavigate();

  const navigateToHome = () => {
    navigate("/");
  };

  return <NoteForm {...props} navigateToHome={navigateToHome} />;
}

class NoteForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: "",
      body: "",
      submitting: false,
    };

    this.onInputHandler = this.onInputHandler.bind(this);
  }

  handleChangeTitle = (e) => {
    this.setState({ title: e.target.value });
  };

  onInputHandler(event) {
    this.setState({ body: event.target.innerHTML });
  }

  handleSubmit = async (e) => {
    e.preventDefault();
    const { title, body } = this.state;
    if (!title && !body) return;

    this.setState({ submitting: true });

    try {
      await addNote({ title, body }); 
      if (this.props.fetchNotes) this.props.fetchNotes(); 
      this.setState({ title: "", body: "" });
      if (this.props.navigateToHome) this.props.navigateToHome();
    } catch (err) {
      alert("Gagal menambahkan catatan");
    } finally {
      this.setState({ submitting: false });
    }
  };

  render() {
    const { title, submitting } = this.state;

    return (
      <LanguageContext.Consumer>
        {({ language }) => (
          <form onSubmit={this.handleSubmit}>
            <input
              type="text"
              placeholder={language === "id" ? "Judul" : "Title"}
              value={title}
              onChange={this.handleChangeTitle}
              disabled={submitting}
            />
            <div
              className="add-new-page__input__body"
              data-placeholder={
                language === "id" ? "Isi catatan..." : "Write your note..."
              }
              contentEditable
              onInput={this.onInputHandler}
              disabled={submitting}
            />
            <button type="submit" disabled={submitting}>
              {submitting
                ? language === "id"
                  ? "Menyimpan..."
                  : "Saving..."
                : language === "id"
                ? "Tambah Catatan"
                : "Add Note"}
            </button>
          </form>
        )}
      </LanguageContext.Consumer>
    );
  }
}

export default NoteFormWrapper;
