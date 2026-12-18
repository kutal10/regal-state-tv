export type ArtifactKind = 'video' | 'note' | 'conversation';
export type ArtifactState = 'released' | 'rough' | 'idea';

export type Reference = {
	label: string;
	meta: string;
};

export type Artifact = {
	slug: string;
	title: string;
	kind: ArtifactKind;
	state: ArtifactState;
	texture: number;
	youtubeId?: string;
	duration: string;
	date: string;
	summary: string;
	questions: string[];
	triggeredBy: string;
	references: Reference[];
	rejected?: string[];
	contradicts?: { slug: string; label: string };
	openQuestions: string[];
	nextMove?: string;
};

export type Idea = {
	slug: string;
	title: string;
	state: Extract<ArtifactState, 'idea'>;
	texture: number;
	line: string;
	questions: string[];
};

export type ArchiveTier = {
	id: ArtifactState;
	label: string;
	line: string;
};

export const archiveTiers: ArchiveTier[] = [
	{ id: 'released', label: 'Released', line: 'Finished work, ready to return to.' },
	{ id: 'rough', label: 'Rough Cuts', line: 'In motion — open threads, partial notes.' },
	{ id: 'idea', label: 'Future Ideas', line: 'Seeds held for the right moment. Not artifacts yet.' },
];

export type Inquiry = {
	slug: string;
	question: string;
	line: string;
	artifactSlugs: string[];
	openThreads: string[];
};

export const site = {
	name: 'Regal State',
	tagline: 'Curated independent documentaries',
	email: 'hello@regalstate.tv',
	instagram: 'https://www.instagram.com/regal_state',
	youtube: 'https://www.youtube.com/@regalstate',
};

export const inquiries: Inquiry[] = [
	{
		slug: 'repetition',
		question: 'Why do artists repeat themselves?',
		line: 'Essays on motifs, obsession, seriality, and sampling — repetition as a form of thinking, not a failure of imagination.',
		artifactSlugs: ['the-serial-impulse', 'notes-on-motifs', 'on-standing-still'],
		openThreads: [
			'Is a motif discovered or installed?',
			'Where seriality becomes mannerism',
		],
	},
	{
		slug: 'visible-technique',
		question: 'What happens when technique becomes visible?',
		line: 'Essays on editing, brushwork, virtuosity, and production — the moment the hand stops hiding.',
		artifactSlugs: ['the-serial-impulse', 'grain-and-control', 'on-standing-still'],
		openThreads: [
			'Can a cut be honest?',
			'Virtuosity as a mask for doubt',
		],
	},
	{
		slug: 'ugliness',
		question: 'Can ugliness be beautiful?',
		line: 'Essays connecting punk, brutalism, distortion, and wear — value systems that begin where polish ends.',
		artifactSlugs: ['against-polish'],
		openThreads: [
			'Distress: evidence or costume?',
			'Who is permitted to be rough?',
		],
	},
];

export const artifacts: Artifact[] = [
	{
		slug: 'the-serial-impulse',
		title: 'Taylor Swift',
		kind: 'video',
		state: 'rough',
		texture: 4,
		youtubeId: 'n0pzk9zhls0',
		duration: '24 min',
		date: '2026-08-14',
		summary:
			"A rough-cut study of Taylor Swift's songbook and stagecraft — how a career is built through returns, callbacks, and carefully repeated motifs.",
		questions: ['repetition', 'visible-technique'],
		triggeredBy:
			'Hearing a callback in a later song and wondering whether it was a sequel, a memory, or a promise.',
		references: [
			{ label: 'Taylor Swift — The Eras Tour', meta: 'concert film, 2023' },
			{ label: 'Taylor Swift — folklore', meta: 'album, 2020' },
			{ label: 'Dolly Parton — storytellers', meta: 'songwriting' },
		],
		rejected: [
			'A chart-by-chart timeline — too much data, too little argument',
			'A ranking of eras — felt like a listicle, not a film',
		],
		openQuestions: [
			'Is reinvention a repetition or a break?',
			'When does a signature become a formula?',
		],
		nextMove: 'Follow the thread into the bridge — where the repeated line finally changes meaning.',
	},
	{
		slug: 'notes-on-motifs',
		title: 'Niall Horan',
		kind: 'note',
		state: 'rough',
		texture: 11,
		duration: '7 min read',
		date: '2026-08-02',
		summary:
			'Fragments toward a portrait of Niall Horan — the acoustic guitar, the understated vocal, and the craft of a song that refuses to rush.',
		questions: ['repetition'],
		triggeredBy:
			'Hearing a quiet acoustic track fill a room without raising its voice, and wanting to know how it was built.',
		references: [
			{ label: 'Niall Horan — Flicker', meta: 'album, 2017' },
			{ label: 'Niall Horan — Heartbreak Weather', meta: 'album, 2020' },
		],
		rejected: [
			'A boy-band retrospective — too broad, and it missed the solo work',
		],
		openQuestions: [
			'Can restraint carry a stadium?',
			'What does a small song ask of a big room?',
		],
		nextMove: 'Listen to the quietest verse in the catalogue until it says why it works.',
	},
	{
		slug: 'grain-and-control',
		title: 'David Bowie',
		kind: 'video',
		state: 'released',
		texture: 17,
		youtubeId: 'n0pzk9zhls0',
		duration: '31 min',
		date: '2026-07-11',
		summary:
			"A conversation on texture, persona, and control in David Bowie's work — what a voice, a costume, and a production choice promise, and what they can fake.",
		questions: ['visible-technique', 'ugliness'],
		triggeredBy:
			'An argument about whether the Berlin recordings still sound handmade, held in a kitchen, unresolved.',
		references: [
			{ label: 'David Bowie — Low', meta: 'album, 1977' },
			{ label: 'David Bowie — “Heroes”', meta: 'album, 1977' },
			{ label: 'Brian Eno — Ambient 1: Music for Airports', meta: 'album, 1978' },
		],
		contradicts: { slug: 'against-polish', label: 'Fleetwood Mac' },
		rejected: [
			'A costume gallery — the images argued louder than the music',
			'A list of alter egos — the personas started to blur together',
		],
		openQuestions: [
			'Can a persona be honest?',
			'When does experimentation become a costume?',
		],
		nextMove: 'Push the artificial-grain thread until it meets Fleetwood Mac on its own ground.',
	},
	{
		slug: 'against-polish',
		title: 'Fleetwood Mac',
		kind: 'video',
		state: 'released',
		texture: 23,
		youtubeId: 'n0pzk9zhls0',
		duration: '18 min',
		date: '2026-06-20',
		summary:
			'Rumours, friction, and the sound of a band turning personal chaos into meticulous pop — on roughness that is earned and smoothness that hides the seams.',
		questions: ['ugliness'],
		triggeredBy:
			'Hearing a studio take fall apart and preferring the version that somehow survives.',
		references: [
			{ label: 'Fleetwood Mac — Rumours', meta: 'album, 1977' },
			{ label: 'Fleetwood Mac — Tusk', meta: 'album, 1979' },
			{ label: 'Reyner Banham — The New Brutalism', meta: 'essay, 1955' },
		],
		contradicts: { slug: 'grain-and-control', label: 'David Bowie' },
		rejected: [
			'A break-up timeline — the gossip drowned out the sound',
			'A gear breakdown — the equipment won too easily',
		],
		openQuestions: [
			'Is polish a lie?',
			'Can a band argue its way into honesty?',
		],
		nextMove: 'Test the claim against David Bowie — is distortion just another kind of polish?',
	},
	{
		slug: 'on-standing-still',
		title: 'Joni Mitchell',
		kind: 'conversation',
		state: 'released',
		texture: 29,
		youtubeId: 'n0pzk9zhls0',
		duration: '42 min',
		date: '2026-05-30',
		summary:
			'A long conversation on Joni Mitchell’s open tunings, painterly chords, and a body of work that keeps returning to the same questions of love, landscape, and time.',
		questions: ['repetition', 'visible-technique'],
		triggeredBy:
			'Listening to Blue and Hejira back to back on a train as the same sky kept changing.',
		references: [
			{ label: 'Joni Mitchell — Blue', meta: 'album, 1971' },
			{ label: 'Joni Mitchell — Hejira', meta: 'album, 1976' },
			{ label: 'Agnes Martin — writings', meta: 'lectures, 1970s' },
		],
		rejected: [
			'A tidy album-by-album timeline — it flattened a restless catalogue',
		],
		openQuestions: [
			'Where is the line between a signature and a habit?',
			'What does a song keep when it is rewritten?',
		],
		nextMove: 'Return when the next archive recording surfaces — or when the tuning changes again.',
	},
];

export const ideas: Idea[] = [
	{
		slug: 'rooms-that-remember',
		title: 'Frank Ocean',
		state: 'idea',
		texture: 7,
		line: 'On rooms, memory, and the long echo of a voice — an essay on Frank Ocean’s patient, spacious arrangements.',
		questions: ['repetition', 'ugliness'],
	},
	{
		slug: 'the-unread-margin',
		title: 'Radiohead',
		state: 'idea',
		texture: 13,
		line: 'On alternate takes, marginal notes, and what a band leaves out — a study of Radiohead’s unreleased archive.',
		questions: ['visible-technique'],
	},
	{
		slug: 'slow-tv-fast-world',
		title: 'The Beatles',
		state: 'idea',
		texture: 21,
		line: 'On long duration as a form of attention — what the long-form Beatles archive asks of a listener in a fast world.',
		questions: ['repetition'],
	},
];

export function getArtifactBySlug(slug: string): Artifact | undefined {
	return artifacts.find((artifact) => artifact.slug === slug);
}

export function getIdeaBySlug(slug: string): Idea | undefined {
	return ideas.find((idea) => idea.slug === slug);
}

export function getInquiryArtifacts(inquiry: Inquiry): Artifact[] {
	return inquiry.artifactSlugs
		.map(getArtifactBySlug)
		.filter((artifact): artifact is Artifact => Boolean(artifact));
}

export function getIdeasForQuestions(questionSlugs: string[]): Idea[] {
	return ideas.filter((idea) => idea.questions.some((slug) => questionSlugs.includes(slug)));
}

export function getChronologicalArtifacts(): Artifact[] {
	return [...artifacts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getArtifactsForTier(tierId: ArtifactState): Artifact[] {
	if (tierId !== 'idea') {
		return getChronologicalArtifacts().filter((artifact) => artifact.state === tierId);
	}
	return [];
}

export function getIdeasForTier(tierId: ArtifactState): Idea[] {
	return tierId === 'idea' ? ideas : [];
}