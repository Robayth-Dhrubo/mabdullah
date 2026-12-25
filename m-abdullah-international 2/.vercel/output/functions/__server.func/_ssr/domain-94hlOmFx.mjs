//#region node_modules/.nitro/vite/services/ssr/assets/domain-94hlOmFx.js
var stageLabel = {
	received: "Received",
	under_review: "Under review",
	shortlisted: "Shortlisted",
	interview: "Interview or trade test",
	selected: "Selected",
	documentation: "Documentation",
	ready_to_travel: "Ready to travel",
	closed: "Closed"
};
/** What a candidate is told when they look up their reference number. */
var stageExplanation = {
	received: "Your CV and details are with us and your reference number is live.",
	under_review: "A recruitment officer is checking your trade, experience and documents against open circulars.",
	shortlisted: "You have been put forward to an employer for a specific circular.",
	interview: "You have been called for assessment. The date and place are in the notice and in the call you receive.",
	selected: "The employer has selected you. Documentation and clearance begin.",
	documentation: "Medical, contract, visa and BMET clearance are in progress.",
	ready_to_travel: "Everything is in order and your departure is being scheduled.",
	closed: "This application is closed. Call the office if you would like to be considered for something else."
};
var roleLabel = {
	super_admin: "Super administrator",
	recruitment_officer: "Recruitment officer",
	content_editor: "Content editor",
	translation_reviewer: "Translation reviewer"
};
/** What each role is allowed to do, in one place so the UI and the server agree. */
var rolePermissions = {
	super_admin: {
		notices: true,
		candidates: true,
		jobs: true,
		content: true,
		staff: true,
		translations: true
	},
	recruitment_officer: {
		notices: true,
		candidates: true,
		jobs: true,
		content: false,
		staff: false,
		translations: false
	},
	content_editor: {
		notices: true,
		candidates: false,
		jobs: false,
		content: true,
		staff: false,
		translations: false
	},
	translation_reviewer: {
		notices: false,
		candidates: false,
		jobs: false,
		content: false,
		staff: false,
		translations: true
	}
};
/** Bumped whenever the wording of the privacy notice changes. */
var NOTICE_VERSION = "2026-12-25";
//#endregion
export { stageLabel as a, stageExplanation as i, roleLabel as n, rolePermissions as r, NOTICE_VERSION as t };
