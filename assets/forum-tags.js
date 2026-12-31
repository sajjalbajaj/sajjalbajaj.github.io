/* Shared by the live forum and the static-page builder. No private fields. */
(() => {
  'use strict';
  const taxonomy = [
    ['hrms', 'HRMS', '\\bhrms\\b|human resources'],
    ['employee-records', 'Employee Records', 'employee records|employee master|personnel'],
    ['attendance', 'Attendance', 'attendance|check-in|check-out|clock-in|clock-out'],
    ['time-off', 'Time Off', 'time off|leave|accrual|holiday'],
    ['payroll', 'Payroll', 'payroll|payslip|salary|work entries|work-entry'],
    ['recruitment', 'Recruitment', 'recruit|candidate|applicant|vacanc'],
    ['appraisals', 'Appraisals', 'appraisal|performance review|performance goal'],
    ['expenses', 'Expenses', 'expense|reimbursement|receipt claim'],
    ['onboarding', 'Onboarding', 'onboarding|offboarding|new starter|leaver'],
    ['odoo-sh', 'Odoo.sh', 'odoo\\.sh'],
    ['licensing', 'Licensing', 'licen[cs]e|subscription'],
    ['deployment', 'Deployment', 'staging|rollback|go-live|production issue|odoo\\.sh deployment'],
    ['crm', 'CRM', '\\bcrm\\b|leads?|opportunit|prospects?|enquir'],
    ['sales', 'Sales', '\\bsales?\\b|quotations?|discount|customer order'],
    ['inventory', 'Inventory', 'inventory|warehous|\\bstock\\b|barcodes?|dispatch|deliver|returns?'],
    ['manufacturing', 'Manufacturing', 'manufactur|production|bill of materials|components?|subcontract'],
    ['purchasing', 'Purchasing', 'purchas|suppliers?|vendors?|replenish|procure|\\brfq\\b'],
    ['helpdesk', 'Helpdesk', 'helpdesk|tickets?|support incident|support review'],
    ['field-service', 'Field Service', 'field service|technician|service visit|repairs?|maintenance visit'],
    ['integrations', 'Integrations', 'integrat|synchroni|\\bapi\\b|connected systems?|online store|external store'],
    ['data-migration', 'Data Migration', 'migrat|\\bimport|cutover|opening balances?'],
    ['access-rights', 'Access Rights', 'access rights|permissions?|user roles?|employee moves|access change'],
    ['reporting', 'Reporting', 'reporting|reports?|dashboards?|metrics?|measures?|totals'],
    ['project-delivery', 'Project Delivery', 'project delivery|implementation handover|\\buat\\b|scope change|implementation track|sign-off'],
    ['training', 'Training', 'training|\\btrain\\b|practis|occasional approvers'],
    ['automation', 'Automation', 'automat|\\bai\\b|manual process'],
    ['go-live', 'Go-live', 'go-live|rollout|first rollout'],
    ['approvals', 'Approvals', 'approv|authoris|threshold'],
    ['sla', 'SLA', '\\bsla\\b|service commitment|service level'],
    ['traceability', 'Traceability', 'traceab|serial|\\blots?\\b'],
    ['invoicing', 'Invoicing', 'invoic|billable|billing|prepaid|timesheet'],
  ].map(([slug, name, pattern]) => ({slug, name, pattern}));
  const tags = [{slug:'odoo', name:'Odoo'}, ...taxonomy, {slug:'erp-implementation', name:'ERP Implementation'}];
  function classify(topic, site = 'sajjal') {
    const title = String(topic.title || '').toLowerCase();
    const context = String(topic.context || '').toLowerCase();
    const deployment = /staging|rollback|odoo\.sh|production issue/.test(title + ' ' + context);
    const matches = taxonomy.map((tag, order) => {
      let scope = context;
      let subject = title;
      // Delivery projects and software production environments are not stock/manufacturing topics.
      if (tag.slug === 'inventory') scope = scope.replace(/project delivery/g, 'project');
      if (tag.slug === 'manufacturing' && deployment) {
        scope = scope.replace(/production/g, 'environment');
        subject = subject.replace(/production/g, 'environment');
      }
      if (tag.slug === 'invoicing' && /licen[cs]e|subscription/.test(title)) subject = subject.replace(/invoice/g, 'document');
      const primary = (tag.slug === 'hrms' && /^hrms\b/i.test(scope)) ||
        (tag.slug === 'crm' && /^crm\b/i.test(scope)) ||
        (tag.slug === 'helpdesk' && /^helpdesk\b/i.test(scope));
      return {...tag, order,
        score: (primary ? 20 : 0) + (new RegExp(tag.pattern, 'i').test(scope) ? 3 : 0) +
               (new RegExp(tag.pattern, 'i').test(subject) ? 2 : 0)};
    })
      .filter(tag => tag.score > 0).sort((a,b) => b.score - a.score || a.order - b.order);
    const selected = matches.slice(0, site === 'sajjal' ? 3 : 4).map(({slug,name}) => ({slug,name}));
    if (site === 'sajjal') selected.unshift({slug:'odoo', name:'Odoo'});
    if (selected.length < 2) selected.push({slug:'erp-implementation', name:'ERP Implementation'});
    return selected;
  }
  const api = {classify, tags:tags.map(({slug,name}) => ({slug,name}))};
  if (typeof module !== 'undefined') module.exports = api;
  globalThis.ForumTags = api;
})();
