import { AUTHOR } from '../data/config';

export default function Footer() {
    return (
        <footer className="footer">
            <span>
                Made with <span role="img" aria-label="love">❤️</span> by {AUTHOR}
            </span>
        </footer>
    );
}