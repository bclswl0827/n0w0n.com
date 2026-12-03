import { useState } from 'react';

import { FriendsConfig } from '../../config/friends';

const Links = () => {
    const [friends] = useState(() => {
        const list = [...FriendsConfig];
        for (let i = list.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [list[i], list[j]] = [list[j], list[i]];
        }
        return list;
    });
    return (
        <>
            <h1>Friend Links</h1>
            <ul>
                {friends.map(({ name, url, description }) => (
                    <li className="entry" key={url}>
                        <h2>
                            <a href={url} target="_blank" rel="noreferrer">
                                {name}
                            </a>
                        </h2>
                        <p>{description}</p>
                    </li>
                ))}
            </ul>
        </>
    );
};
export default Links;
