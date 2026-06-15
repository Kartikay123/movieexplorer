"""Sample dataset used to seed the database on first run.

The data is intentionally interconnected (directors and actors recur across
movies) so that the filtering features have something meaningful to show:
e.g. Leonardo DiCaprio appears in four films, Christopher Nolan directs four,
Timothee Chalamet links three. Ratings and reviews are mock data.
"""

from __future__ import annotations

GENRES: list[str] = [
    "Action",
    "Adventure",
    "Animation",
    "Comedy",
    "Crime",
    "Drama",
    "Fantasy",
    "Mystery",
    "Romance",
    "Sci-Fi",
    "Thriller",
    "War",
]

DIRECTORS: list[dict] = [
    {
        "name": "Christopher Nolan",
        "birth_year": 1970,
        "nationality": "British-American",
        "bio": "Filmmaker known for cerebral, often nonlinear storytelling across "
        "the action, sci-fi and thriller genres.",
    },
    {
        "name": "Quentin Tarantino",
        "birth_year": 1963,
        "nationality": "American",
        "bio": "Writer-director celebrated for stylised violence, sharp dialogue "
        "and nonlinear narratives.",
    },
    {
        "name": "Bong Joon-ho",
        "birth_year": 1969,
        "nationality": "South Korean",
        "bio": "Director whose genre-bending films blend social satire with "
        "thriller and drama.",
    },
    {
        "name": "Greta Gerwig",
        "birth_year": 1983,
        "nationality": "American",
        "bio": "Actor turned director known for warm, literate coming-of-age "
        "dramas.",
    },
    {
        "name": "Denis Villeneuve",
        "birth_year": 1967,
        "nationality": "Canadian",
        "bio": "Director of visually expansive, contemplative science-fiction "
        "and thrillers.",
    },
    {
        "name": "Martin Scorsese",
        "birth_year": 1942,
        "nationality": "American",
        "bio": "Legendary director of crime epics and character studies of "
        "ambition and excess.",
    },
    {
        "name": "Hayao Miyazaki",
        "birth_year": 1941,
        "nationality": "Japanese",
        "bio": "Co-founder of Studio Ghibli and a master of hand-drawn "
        "animated fantasy.",
    },
]

ACTORS: list[dict] = [
    {"name": "Leonardo DiCaprio", "birth_year": 1974, "nationality": "American",
     "bio": "Academy Award-winning actor known for intense, transformative roles."},
    {"name": "Joseph Gordon-Levitt", "birth_year": 1981, "nationality": "American",
     "bio": "Versatile actor and filmmaker active since childhood."},
    {"name": "Elliot Page", "birth_year": 1987, "nationality": "Canadian",
     "bio": "Actor and producer acclaimed for independent and blockbuster work."},
    {"name": "Tom Hardy", "birth_year": 1977, "nationality": "British",
     "bio": "Actor recognised for physically committed, often transformative roles."},
    {"name": "Matthew McConaughey", "birth_year": 1969, "nationality": "American",
     "bio": "Oscar-winning actor known for a career-redefining dramatic run."},
    {"name": "Anne Hathaway", "birth_year": 1982, "nationality": "American",
     "bio": "Academy Award-winning actor at home in drama and comedy alike."},
    {"name": "Jessica Chastain", "birth_year": 1977, "nationality": "American",
     "bio": "Actor and producer known for fiercely independent characters."},
    {"name": "Christian Bale", "birth_year": 1974, "nationality": "British",
     "bio": "Actor famed for extreme physical transformations between roles."},
    {"name": "Heath Ledger", "birth_year": 1979, "nationality": "Australian",
     "bio": "Acclaimed actor whose performances ranged from romance to villainy."},
    {"name": "John Travolta", "birth_year": 1954, "nationality": "American",
     "bio": "Actor and dancer whose career spans several Hollywood eras."},
    {"name": "Samuel L. Jackson", "birth_year": 1948, "nationality": "American",
     "bio": "Prolific actor and one of the highest-grossing performers of all time."},
    {"name": "Uma Thurman", "birth_year": 1970, "nationality": "American",
     "bio": "Actor and frequent Tarantino collaborator."},
    {"name": "Jamie Foxx", "birth_year": 1967, "nationality": "American",
     "bio": "Oscar-winning actor, comedian and musician."},
    {"name": "Christoph Waltz", "birth_year": 1956, "nationality": "Austrian-German",
     "bio": "Two-time Academy Award winner known for eloquent, layered villains."},
    {"name": "Song Kang-ho", "birth_year": 1967, "nationality": "South Korean",
     "bio": "Leading Korean actor and frequent Bong Joon-ho collaborator."},
    {"name": "Cho Yeo-jeong", "birth_year": 1981, "nationality": "South Korean",
     "bio": "Actor known for nuanced film and television roles."},
    {"name": "Timothee Chalamet", "birth_year": 1995, "nationality": "American-French",
     "bio": "Actor acclaimed for sensitive leading roles in contemporary cinema."},
    {"name": "Zendaya", "birth_year": 1996, "nationality": "American",
     "bio": "Actor and producer who moved from television to blockbuster films."},
    {"name": "Rebecca Ferguson", "birth_year": 1983, "nationality": "Swedish-British",
     "bio": "Actor known for commanding presence in genre cinema."},
    {"name": "Oscar Isaac", "birth_year": 1979, "nationality": "Guatemalan-American",
     "bio": "Actor and musician with a wide-ranging filmography."},
    {"name": "Ryan Gosling", "birth_year": 1980, "nationality": "Canadian",
     "bio": "Actor known for understated, melancholic leading roles."},
    {"name": "Ana de Armas", "birth_year": 1988, "nationality": "Cuban-Spanish",
     "bio": "Actor who rose to international prominence in the late 2010s."},
    {"name": "Saoirse Ronan", "birth_year": 1994, "nationality": "Irish-American",
     "bio": "Four-time Academy Award nominee acclaimed since her teens."},
    {"name": "Florence Pugh", "birth_year": 1996, "nationality": "British",
     "bio": "Actor recognised for emotionally raw performances."},
    {"name": "Margot Robbie", "birth_year": 1990, "nationality": "Australian",
     "bio": "Actor and producer at home in both prestige and blockbuster films."},
    {"name": "Jonah Hill", "birth_year": 1983, "nationality": "American",
     "bio": "Actor, writer and director moving between comedy and drama."},
    {"name": "Brad Pitt", "birth_year": 1963, "nationality": "American",
     "bio": "Academy Award-winning actor and producer."},
    {"name": "Cillian Murphy", "birth_year": 1976, "nationality": "Irish",
     "bio": "Actor known for intense, interior performances."},
    {"name": "Emily Blunt", "birth_year": 1983, "nationality": "British-American",
     "bio": "Actor acclaimed across drama, musicals and action."},
    {"name": "Robert Downey Jr.", "birth_year": 1965, "nationality": "American",
     "bio": "Actor whose career spans indie drama to global blockbusters."},
]

# Each movie references directors/actors/genres by name; the seeder resolves
# those names to ORM objects so the relationships are wired up correctly.
MOVIES: list[dict] = [
    {
        "title": "Inception",
        "release_year": 2010,
        "rating": 8.8,
        "runtime": 148,
        "director": "Christopher Nolan",
        "genres": ["Action", "Sci-Fi", "Thriller"],
        "actors": ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"],
        "synopsis": "A thief who steals corporate secrets through dream-sharing "
        "technology is given the inverse task of planting an idea into a target's mind.",
        "reviews": [
            {"author": "Reel Review", "rating": 9.0,
             "comment": "A dizzying, ambitious heist film that rewards repeat viewing."},
            {"author": "Maya P.", "rating": 8.5, "comment": "That ending still haunts me."},
        ],
    },
    {
        "title": "Interstellar",
        "release_year": 2014,
        "rating": 8.6,
        "runtime": 169,
        "director": "Christopher Nolan",
        "genres": ["Adventure", "Drama", "Sci-Fi"],
        "actors": ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
        "synopsis": "A team of explorers travels through a wormhole in space in an "
        "attempt to ensure humanity's survival.",
        "reviews": [
            {"author": "Sky Cinema", "rating": 8.7,
             "comment": "Emotionally and scientifically ambitious in equal measure."},
        ],
    },
    {
        "title": "The Dark Knight",
        "release_year": 2008,
        "rating": 9.0,
        "runtime": 152,
        "director": "Christopher Nolan",
        "genres": ["Action", "Crime", "Drama"],
        "actors": ["Christian Bale", "Heath Ledger"],
        "synopsis": "Batman raises the stakes in his war on crime against a "
        "criminal mastermind known as the Joker.",
        "reviews": [
            {"author": "Gotham Gazette", "rating": 9.5,
             "comment": "Heath Ledger's Joker is the gold standard for screen villains."},
            {"author": "Dev K.", "rating": 9.0, "comment": "Still the best of the trilogy."},
        ],
    },
    {
        "title": "Oppenheimer",
        "release_year": 2023,
        "rating": 8.4,
        "runtime": 180,
        "director": "Christopher Nolan",
        "genres": ["Drama", "Thriller", "War"],
        "actors": ["Cillian Murphy", "Emily Blunt", "Robert Downey Jr.", "Matt Damon"],
        "synopsis": "The story of J. Robert Oppenheimer and his role in the "
        "development of the atomic bomb.",
        "reviews": [
            {"author": "History on Film", "rating": 8.8,
             "comment": "A towering, talky character study with explosive stakes."},
        ],
    },
    {
        "title": "Pulp Fiction",
        "release_year": 1994,
        "rating": 8.9,
        "runtime": 154,
        "director": "Quentin Tarantino",
        "genres": ["Crime", "Drama"],
        "actors": ["John Travolta", "Samuel L. Jackson", "Uma Thurman"],
        "synopsis": "The lives of two mob hitmen, a boxer and a pair of diner "
        "bandits intertwine in four tales of violence and redemption.",
        "reviews": [
            {"author": "Indie Frame", "rating": 9.2,
             "comment": "Endlessly quotable and structurally daring."},
        ],
    },
    {
        "title": "Django Unchained",
        "release_year": 2012,
        "rating": 8.4,
        "runtime": 165,
        "director": "Quentin Tarantino",
        "genres": ["Drama", "Action"],
        "actors": ["Jamie Foxx", "Christoph Waltz", "Leonardo DiCaprio", "Samuel L. Jackson"],
        "synopsis": "A freed slave sets out to rescue his wife from a brutal "
        "plantation owner with the help of a German bounty hunter.",
        "reviews": [
            {"author": "Reel Review", "rating": 8.3,
             "comment": "Waltz and DiCaprio are electric together."},
        ],
    },
    {
        "title": "Once Upon a Time in Hollywood",
        "release_year": 2019,
        "rating": 7.6,
        "runtime": 161,
        "director": "Quentin Tarantino",
        "genres": ["Comedy", "Drama"],
        "actors": ["Leonardo DiCaprio", "Brad Pitt", "Margot Robbie"],
        "synopsis": "A fading television actor and his stunt double navigate a "
        "changing Hollywood in 1969.",
        "reviews": [
            {"author": "Maya P.", "rating": 7.8, "comment": "A hangout movie with a wild finale."},
        ],
    },
    {
        "title": "Parasite",
        "release_year": 2019,
        "rating": 8.5,
        "runtime": 132,
        "director": "Bong Joon-ho",
        "genres": ["Comedy", "Drama", "Thriller"],
        "actors": ["Song Kang-ho", "Cho Yeo-jeong"],
        "synopsis": "A poor family schemes to become employed by a wealthy "
        "household, with unforeseen consequences.",
        "reviews": [
            {"author": "World Cinema Now", "rating": 9.1,
             "comment": "A razor-sharp class satire that earns every twist."},
            {"author": "Dev K.", "rating": 8.6, "comment": "Deserved every award it won."},
        ],
    },
    {
        "title": "Dune",
        "release_year": 2021,
        "rating": 8.0,
        "runtime": 155,
        "director": "Denis Villeneuve",
        "genres": ["Adventure", "Sci-Fi"],
        "actors": ["Timothee Chalamet", "Zendaya", "Rebecca Ferguson", "Oscar Isaac"],
        "synopsis": "A noble family becomes embroiled in a war for control over "
        "the galaxy's most valuable asset on the desert planet Arrakis.",
        "reviews": [
            {"author": "Sky Cinema", "rating": 8.2,
             "comment": "Monumental world-building and sound design."},
        ],
    },
    {
        "title": "Blade Runner 2049",
        "release_year": 2017,
        "rating": 8.0,
        "runtime": 164,
        "director": "Denis Villeneuve",
        "genres": ["Drama", "Mystery", "Sci-Fi"],
        "actors": ["Ryan Gosling", "Ana de Armas"],
        "synopsis": "A young blade runner uncovers a long-buried secret that "
        "could plunge what's left of society into chaos.",
        "reviews": [
            {"author": "Neon Critic", "rating": 8.4,
             "comment": "One of the most beautiful sci-fi films ever shot."},
        ],
    },
    {
        "title": "Little Women",
        "release_year": 2019,
        "rating": 7.8,
        "runtime": 135,
        "director": "Greta Gerwig",
        "genres": ["Drama", "Romance"],
        "actors": ["Saoirse Ronan", "Florence Pugh", "Timothee Chalamet"],
        "synopsis": "The four March sisters come of age in the aftermath of the "
        "American Civil War.",
        "reviews": [
            {"author": "Page to Screen", "rating": 8.1,
             "comment": "A fresh, time-shuffled take on a beloved classic."},
        ],
    },
    {
        "title": "Lady Bird",
        "release_year": 2017,
        "rating": 7.4,
        "runtime": 94,
        "director": "Greta Gerwig",
        "genres": ["Comedy", "Drama"],
        "actors": ["Saoirse Ronan", "Timothee Chalamet"],
        "synopsis": "A strong-willed teenager navigates a turbulent senior year "
        "and her relationship with her mother in Sacramento.",
        "reviews": [
            {"author": "Maya P.", "rating": 7.9, "comment": "Specific, funny and deeply felt."},
        ],
    },
    {
        "title": "The Wolf of Wall Street",
        "release_year": 2013,
        "rating": 8.2,
        "runtime": 180,
        "director": "Martin Scorsese",
        "genres": ["Comedy", "Crime", "Drama"],
        "actors": ["Leonardo DiCaprio", "Jonah Hill", "Margot Robbie"],
        "synopsis": "The rise and fall of a New York stockbroker who built a "
        "fortune through fraud and excess.",
        "reviews": [
            {"author": "Reel Review", "rating": 8.0,
             "comment": "A relentless, darkly funny portrait of greed."},
        ],
    },
    {
        "title": "Spirited Away",
        "release_year": 2001,
        "rating": 8.6,
        "runtime": 125,
        "director": "Hayao Miyazaki",
        "genres": ["Animation", "Adventure", "Fantasy"],
        "actors": [],
        "synopsis": "A young girl wanders into a world of spirits and must work "
        "to free herself and her parents from a curse.",
        "reviews": [
            {"author": "Animation Weekly", "rating": 9.0,
             "comment": "A boundlessly imaginative masterpiece."},
            {"author": "Dev K.", "rating": 8.7, "comment": "Gorgeous and strange in the best way."},
        ],
    },
]

# A handful of actors referenced above are not given their own bio entry; add
# them here so every credited cast member resolves to an Actor record.
EXTRA_ACTORS: list[dict] = [
    {"name": "Matt Damon", "birth_year": 1970, "nationality": "American",
     "bio": "Academy Award-winning actor, screenwriter and producer."},
]

# Real poster images (official theatrical posters via Wikimedia). Keyed by movie
# title and applied during seeding. The frontend gracefully falls back to a
# generated gradient placeholder if a URL is missing or fails to load.
POSTERS: dict[str, str] = {
    "Inception": "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",
    "Interstellar": "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    "The Dark Knight": "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg",
    "Oppenheimer": "https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg",
    "Pulp Fiction": "https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg",
    "Django Unchained": "https://upload.wikimedia.org/wikipedia/en/8/8b/Django_Unchained_Poster.jpg",
    "Once Upon a Time in Hollywood": "https://upload.wikimedia.org/wikipedia/en/a/a6/Once_Upon_a_Time_in_Hollywood_poster.png",
    "Parasite": "https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png",
    "Dune": "https://upload.wikimedia.org/wikipedia/en/8/8e/Dune_%282021_film%29.jpg",
    "Blade Runner 2049": "https://upload.wikimedia.org/wikipedia/en/9/9b/Blade_Runner_2049_poster.png",
    "Little Women": "https://upload.wikimedia.org/wikipedia/en/9/9d/Little_Women_%282019_film%29.jpeg",
    "Lady Bird": "https://upload.wikimedia.org/wikipedia/en/6/61/Lady_Bird_poster.jpeg",
    "The Wolf of Wall Street": "https://upload.wikimedia.org/wikipedia/en/d/d8/The_Wolf_of_Wall_Street_%282013%29.png",
    "Spirited Away": "https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png",
}
