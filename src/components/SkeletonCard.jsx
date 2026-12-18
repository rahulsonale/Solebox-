export default function SkeletonCard() {
    return (
        <div className="card card--skeleton" aria-hidden="true">
            <div className="card__media skel" />
            <div className="card__body">
                <div className="skel skel--line" />
                <div className="skel skel--line skel--short" />
                <div className="skel skel--btn" />
            </div>
        </div>
    );
}