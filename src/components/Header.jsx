import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectBagCount } from '../store/selectors';

export default function Header() {
    const count = useSelector(selectBagCount);

    return (
        <header className="header">
            <Link to="/" className="logo" aria-label="SOLEBOX home">
                SOLE<span>BOX</span>
            </Link>


            <Link
                to="/bag"
                className="bag-link"
                aria-label={`Bag, ${count} ${count === 1 ? 'item' : 'items'}`}
            >
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M5 8h14l-1 12H6L5 8Z" />
                    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                </svg>
                <span className="bag-count" aria-hidden="true">
                    {count}
                </span>
            </Link>
        </header>
    );
}