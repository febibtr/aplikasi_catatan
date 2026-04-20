import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import parser from 'html-react-parser';
import { showFormattedDate } from '../utils/index';
import LocaleContext from '../contexts/LocaleContext';

function NoteItem({ id, title, createdAt, body, archived, onDelete, onArchive }) {
  const { locale } = useContext(LocaleContext);

  return (
    <article className="note-item">
      <h3 className="note-item__title">
        <Link to={`/notes/${id}`}>{title}</Link>
      </h3>
      <p className="note-item__createdAt">{showFormattedDate(createdAt)}</p>
      <div className="note-item__body">{parser(body)}</div>
      
      <div className="note-item__action">
        {/* Tombol Arsip / Batal Arsip */}
        <button className="note-item__archive-button" onClick={() => onArchive(id)}>
          {archived 
            ? (locale === 'id' ? 'Aktifkan' : 'Unarchive') 
            : (locale === 'id' ? 'Arsipkan' : 'Archive')
          }
        </button>

        {/* Tombol Hapus */}
        <button className="note-item__delete-button" onClick={() => onDelete(id)}>
          {locale === 'id' ? 'Hapus' : 'Delete'}
        </button>
      </div>
    </article>
  );
}

NoteItem.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  archived: PropTypes.bool.isRequired,
  onDelete: PropTypes.func.isRequired,
  onArchive: PropTypes.func.isRequired,
};

export default NoteItem;