import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import LocaleContext from '../contexts/LocaleContext'; // 2. Pastikan path ini benar

function Navigation() {
  // 3. AMBIL variabel locale di sini agar tidak 'undefined'
  const { locale } = useContext(LocaleContext); 

  return (
    <nav className="navigation">
      <ul>
        <li>
          <Link to="/">
            {locale === 'id' ? 'Beranda' : 'Home'}
          </Link>
        </li>
        <li>
          <Link to="/archives">
            {locale === 'id' ? 'Terarsip' : 'Archived'}
          </Link>
        </li>
        <li>
          <Link to="/notes/new">
            {locale === 'id' ? 'Tambah' : 'Add'}
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;