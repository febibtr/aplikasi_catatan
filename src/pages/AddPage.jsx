import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/network-data';
import LocaleContext from '../contexts/LocaleContext';

function AddPage() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const navigate = useNavigate();
  const { locale } = useContext(LocaleContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    await addNote({ title, body });
    // Kembali ke halaman utama setelah sukses
    navigate('/'); 
  };

  return (
    <section className="add-new-page">
      <h2>{locale === 'id' ? 'Tambah Catatan Baru' : 'Add New Note'}</h2>
      <form onSubmit={onSubmitHandler} className="add-new-page__input">
        <input 
          className="add-new-page__input__title" 
          type="text" 
          placeholder={locale === 'id' ? 'Judul catatan...' : 'Note title...'} 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
        />
        <textarea 
          className="add-new-page__input__body" 
          placeholder={locale === 'id' ? 'Tuliskan catatanmu di sini...' : 'Write your note here...'} 
          value={body} 
          onChange={(e) => setBody(e.target.value)} 
          required 
        />
        <button type="submit" className="action">✔</button>
      </form>
    </section>
  );
}

export default AddPage;