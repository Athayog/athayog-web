const titlePattern =
	/^(?:feat|fix|docs|refactor|perf|test|chore|build|ci)\([a-z0-9]+(?:[.-][a-z0-9]+)*\): [a-z]+(?:-[a-z]+)*(?: [^\s]+)+$/u;

function validateTitle({ header }) {
	return [
		Boolean(header && titlePattern.test(header) && !/(?:\.|#\d+\)?)$/u.test(header)),
		"Use type(scope): imperative summary, e.g. feat(schedule): update the January timetable. Omit the final period and PR number.",
	];
}

const config = {
	defaultIgnores: false,
	plugins: [{ rules: { "project-title": validateTitle } }],
	rules: { "project-title": [2, "always"] },
};

export default config;
