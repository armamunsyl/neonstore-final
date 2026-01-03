import React from 'react'
import { NavLink } from 'react-router';
const GamrCard = ({ game }) => {
    const { id, title, coverPhoto, developer, ratings, description, category } = game;
    // console.log(game)
    return (
        <NavLink to={`/games/${id}`}>
            <div className="glass-card flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-[var(--accent)]">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl">
                    <img
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        src={coverPhoto}
                        alt={title}
                    />
                </div>
                <div className="flex h-full flex-col p-5">
                    <div className='flex items-center justify-between gap-3'>
                        <h2 className="text-lg font-semibold text-[var(--text)]">{title}</h2>
                        <span className="text-sm font-semibold text-[var(--accent)]">{ratings}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-[var(--muted)]">
                        <span>{category}</span>
                        <span>{developer}</span>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{description}</p>
                    <div className="mt-auto pt-5">
                        <span className="btn-primary w-full justify-center">View Details</span>
                    </div>
                </div>
            </div>
        </NavLink>
    )
}

export default GamrCard
