import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote, archiveNote, unarchiveNote, deleteNote } from '../utils/network-data';
import LocaleContext from '../contexts/LocaleContext';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { locale } = useContext(LocaleContext);
  const [note, setNote] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchNote() {
      const { data } = await getNote(id);
      setNote(data);
      setIsLoading(false);
    }
    fetchNote();
  }, [id]);

  async function onArchiveHandler() {
    await archiveNote(id);
    navigate('/');
  }

  async function onUnarchiveHandler() {
    await unarchiveNote(id);
    navigate('/archives');
  }

  if (isLoading) return <p>Memuat...</p>;
  if (!note) return <p>Catatan tidak ditemukan</p>;

  return (
    <section className="detail-page">
      <h3 className="detail-page__title">{note.title}</h3>
      <p className="detail-page__createdAt">{note.createdAt}</p>
      <div className="detail-page__body">{note.body}</div>
      <div className="detail-page__action">
        {note.archived ? (
          <button className="action" onClick={onUnarchiveHandler}>
            {locale === 'id' ? 'Aktifkan' : 'Unarchive'}
          </button>
        ) : (
          <button className="action" onClick={onArchiveHandler}>
            {locale === 'id' ? 'Arsipkan' : 'Archive'}
          </button>
        )}
      </div>
    </section>
  );
}

export default DetailPage;