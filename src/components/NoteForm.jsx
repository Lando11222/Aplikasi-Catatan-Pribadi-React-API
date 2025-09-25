import React from "react";

class NoteForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: "",
      body: "",
    };
  }

  handleChangeTitle = (e) => {
    this.setState({ title: e.target.value });
  };

  handleChangeBody = (e) => {
    this.setState({ body: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { title, body } = this.state;

    //jangan kirim jika title dan body kosong
    if (!title && !body) return;

    //panggil fungsi onAddNote dari parent
    this.props.onAddNote({ title, body });

    //reset form
    this.setState({ title: "", body: "" });
  };

  render() {
    const { title, body } = this.state;

    return (
      <form onSubmit={this.handleSubmit}>
        <input
          type="text"
          placeholder="judul"
          value={title}
          onChange={this.handleChangeBody}
        />
        <button type="submit">Tambah Catatan</button>
      </form>
    );
  }
}

export default NoteForm;
