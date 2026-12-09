const defaultRules = require('../../../config/componentsNotBackedUp');

/**
 * The rule that leaves a component out of the automatic backup, if one does.
 *
 * @param {{repotag?: string, containerData?: string}} component
 * @param {Array<Object>} rules
 * @returns {Object|null}
 */
function ruleLeavingOut(component, rules = defaultRules) {
  const repotag = component?.repotag || '';
  const containerData = component?.containerData || '';
  return rules.find((rule) => rule.repotag.test(repotag) && rule.containerData.test(containerData)) ?? null;
}

/**
 * Whether any of these images is one a rule can leave out. A component whose
 * image matches no rule is backed up whatever its containerData.
 *
 * @param {string[]} repotags
 * @param {Array<Object>} rules
 * @returns {boolean}
 */
function anyImageMayBeLeftOut(repotags, rules = defaultRules) {
  return (repotags || []).some((repotag) => rules.some((rule) => rule.repotag.test(repotag || '')));
}

/**
 * The components of a discovered app that its automatic backup asks for.
 * componentNames, repotags and containerData are the spec's, index for index;
 * a component whose containerData is not known is backed up.
 *
 * @param {{componentNames: string[], repotags?: string[], containerData?: string[]}} app
 * @param {Array<Object>} rules
 * @returns {string[]}
 */
function componentsToBackUp(app, rules = defaultRules) {
  const repotags = app.repotags || [];
  const containerData = app.containerData || [];
  return (app.componentNames || []).filter((name, index) => !ruleLeavingOut({
    repotag: repotags[index],
    containerData: containerData[index],
  }, rules));
}

module.exports = {
  ruleLeavingOut,
  anyImageMayBeLeftOut,
  componentsToBackUp,
};
