import re
import unittest
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / "index.html"


class AnchorParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        if tag == "a" and attrs.get("href", "").startswith("#"):
            target = attrs["href"][1:]
            # Ignore dynamically assembled fragments such as "#"+id+""; they are not static anchors.
            if target and not any(token in target for token in ("+", "'", "\"")):
                self.links.append(target)


class ProjectIntegrityTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = HTML.read_text(encoding="utf-8")
        cls.parser = AnchorParser()
        cls.parser.feed(cls.source)
        cls.parser.close()

    def test_share_market_centre_has_portfolio_calculator_and_research_checklist(self):
        self.assertIn('id="share-market-centre"', self.source)
        self.assertIn('function smCalculatePortfolio()', self.source)
        self.assertIn('function smResetPortfolio()', self.source)
        self.assertIn('id="smPortfolioResult" class="result" role="status" aria-live="polite"', self.source)
        self.assertIn('Company Research Checklist', self.source)
        self.assertIn('ਕੋਈ live market feed ਜਾਂ broker connection ਨਹੀਂ', self.source)
    def test_music_film_revenue_mix_planner_calculates_recoupment_and_break_even(self):
        self.assertIn('id="mf-revenue-mix-planner"', self.source)
        self.assertIn('function mfCalculateRevenueMix()', self.source)
        self.assertIn('function mfResetRevenueMix()', self.source)
        self.assertIn('id="mfRevenueMixResult" class="result" role="status" aria-live="polite"', self.source)
        self.assertIn('breakEven=retention>0?totalCost/retention:null', self.source)
        self.assertIn('Streaming / digital revenue', self.source)
    def test_career_skill_gap_analysis_has_validated_self_assessment(self):
        self.assertIn('id="career-skill-gap-analysis"', self.source)
        self.assertIn('function analyseCareerSkillGaps()', self.source)
        self.assertIn('id="gapTarget"', self.source)
        self.assertIn("Number.isInteger(x)&&x>=0&&x<=5", self.source)
        self.assertIn("30 ਦਿਨਾਂ ਦਾ ਐਕਸ਼ਨ ਪਲਾਨ", self.source)

    def test_ai_personal_tutor_has_validated_inputs_and_chat_backend(self):
        self.assertIn('id="ai-personal-tutor"', self.source)
        self.assertIn('function askPersonalTutor()', self.source)
        self.assertIn('id="tutorQuestion"', self.source)
        self.assertIn('maxlength="1800"', self.source)
        self.assertIn("fetch('/api/chat'", self.source)
        self.assertIn("styles={simple:", self.source)
        self.assertIn("AI Tutor ਲਈ ਸਰਵਰ ਉੱਤੇ /api/chat", self.source)

    def test_smart_revision_and_mock_score_tools_validate_inputs(self):
        self.assertIn('id="smart-revision-mock-centre"', self.source)
        self.assertIn('function makeRevisionSchedule()', self.source)
        self.assertIn('function calculateMockScore()', self.source)
        self.assertIn('correct+wrong!==attempt', self.source)
        self.assertIn('id="mockScoreResult" class="result" role="status" aria-live="polite"', self.source)
    def test_html_is_present_and_nonempty(self):
        self.assertTrue(HTML.exists())
        self.assertGreater(len(self.source), 10000)

    def test_primary_navigation_targets_exist(self):
        required = {
            "services",
            "ai-assistant",
            "business-centre",
            "company-hr-management",
            "enterprise-industry-centre",
            "advanced-tech-centre",
            "smart-future-research-hub",
            "employee-service-navigator",
            "document-intelligence",
        }
        self.assertFalse(required - self.parser.ids,
                         f"Missing section IDs: {sorted(required - self.parser.ids)}")

    def test_internal_navigation_links_resolve(self):
        missing = sorted(set(self.parser.links) - self.parser.ids)
        self.assertFalse(missing, f"Broken in-page links: {missing}")

    def test_research_and_chat_routes_exist(self):
        self.assertTrue((ROOT / "functions" / "api" / "research.js").exists())
        self.assertTrue((ROOT / "functions" / "api" / "document.js").exists())
        self.assertTrue((ROOT / "functions" / "api" / "compare.js").exists())
        self.assertTrue((ROOT / "functions" / "api" / "chat.js").exists())
        self.assertTrue((ROOT / "functions" / "api" / "status.js").exists())
        self.assertTrue((ROOT / "SMART_CENTRAL_AI_BRAIN.md").exists())

    def test_backend_request_safety_guards_exist(self):
        brain = (ROOT / "functions" / "api" / "chat.js").read_text(encoding="utf-8")
        research = (ROOT / "functions" / "api" / "research.js").read_text(encoding="utf-8")
        self.assertIn("MAX_BODY_BYTES", brain)
        self.assertIn("arrayBuffer()", brain)
        self.assertIn("validHistory", brain)
        self.assertIn("MAX_BODY_BYTES", research)
        self.assertIn("arrayBuffer()", research)
        self.assertIn("validDate", research)
        self.assertIn("allowedOrigin", research)
        self.assertIn("isOfficialCandidate", research)
        self.assertIn("official_sources_count", research)
        self.assertIn("TRUSTED_DOMAIN_SUFFIXES", research)
        self.assertIn("HR_DOMAIN_SUFFIXES", research)
        self.assertIn("domain_scope", research)
        self.assertIn("include_domains", research)
        self.assertIn("matchesDomain(item.url, domainFilter)", research)
        self.assertIn("trusted_hr_allowlist", research)
        self.assertIn("function matchesDomain(rawUrl, domains)", research)
        self.assertIn('parsed.protocol !== "https:"', research)
        self.assertIn('host.endsWith("." + domain)', research)
        self.assertIn("official_candidate, source_scope })", research)
        status = (ROOT / "functions" / "api" / "status.js").read_text(encoding="utf-8")
        self.assertIn("onRequestGet", status)
        self.assertIn("openai_api_key", status)
        self.assertIn("tavily_api_key", status)
        self.assertIn("No secret values", status)
        self.assertNotIn("OPENAI_API_KEY:", status)
        self.assertIn("function thkeAskAI()", self.source)
        self.assertIn("domain_scope:'trusted_hr'", self.source)
        pages = (ROOT / ".github" / "workflows" / "pages.yml").read_text(encoding="utf-8")
        legacy_pages = (ROOT / ".github" / "workflows" / "jekyll-gh-pages.yml").read_text(encoding="utf-8")
        self.assertIn('branches: ["main"]', pages)
        self.assertIn("workflow_dispatch:", legacy_pages)
        self.assertNotIn('push:', legacy_pages)
        self.assertIn("function thkeAskAI()", self.source)
        self.assertIn("domain_scope:'trusted_hr'", self.source)
        document = (ROOT / "functions" / "api" / "document.js").read_text(encoding="utf-8")
        self.assertIn("MAX_DOCUMENT_CHARS", document)
        self.assertIn("arrayBuffer()", document)
        self.assertIn("untrusted", document)
        self.assertIn("/api/document", self.source)
        self.assertIn("/api/compare", self.source)
        self.assertIn("rule-circular-comparison", self.source)
        self.assertIn("employee-benefits-calculator", self.source)
        self.assertIn("universal-hr-intelligence", self.source)
        self.assertIn("trusted-hr-knowledge-engine", self.source)
        self.assertIn("function thkeSearch()", self.source)
        self.assertIn("site:'+domain", self.source)
        self.assertIn("egazette.gov.in", self.source)
        self.assertIn("URL ਦਾ ਅਸਲ domain", self.source)
        self.assertIn("live circular feed", self.source)
        self.assertIn("function uhiBuildCase()", self.source)
        self.assertIn("function uhiCopyCase()", self.source)
        self.assertIn("function uhiDownloadCase()", self.source)
        self.assertIn("SMART SEVA AI — HR CASE BRIEF", self.source)
        self.assertIn("ਇਹ ਫਾਰਮ ਆਪਣੇ ਆਪ ਸਰਵਰ ਨੂੰ ਡਾਟਾ ਨਹੀਂ ਭੇਜਦਾ", self.source)
        self.assertIn("function employeeBenefitsCalc()", self.source)
        self.assertIn("function employeeBenefitsReset()", self.source)
        self.assertIn("ebLeaveDivisor", self.source)
        self.assertIn("ਕੁੱਲ ਅੰਦਾਜ਼ਨ ਰਕਮ", self.source)
        comparison = (ROOT / "functions" / "api" / "compare.js").read_text(encoding="utf-8")
        self.assertIn("MAX_BODY_BYTES", comparison)
        self.assertIn("arrayBuffer()", comparison)
        self.assertIn("allowedOrigin", comparison)
        self.assertIn("untrusted data", comparison)
        self.assertIn("supersession", comparison)
        self.assertIn("diExtractPdf", self.source)
        self.assertIn("pdfjsLib", self.source)
        self.assertIn("eng+hin+pan", self.source)
        self.assertIn("file.size>8*1024*1024", self.source)
        self.assertIn("pdf.numPages>8", self.source)

    def test_language_switch_persists_and_has_safe_fallback(self):
        source = HTML.read_text(encoding="utf-8")
        self.assertIn("function applySmartLanguage(lang)", source)
        self.assertIn("smartSevaLanguage", source)
        self.assertIn("applySmartLanguage(saved)", source)
        self.assertIn("chosen==='hi'?el.dataset.pa:el.dataset.en", source)
        self.assertIn("सेवा खोजें", source)

    def test_mobile_accessibility_and_responsive_navigation(self):
        self.assertIn("nav>div:last-child{display:flex", self.source)
        self.assertIn("@media(max-width:600px)", self.source)
        self.assertIn("min-height:44px", self.source)
        self.assertIn("@media(prefers-reduced-motion:reduce)", self.source)
        self.assertIn("scroll-behavior:auto!important", self.source)

    def test_unified_search_covers_service_cards_and_quick_links(self):
        self.assertIn("document.querySelectorAll('#cards .card')", self.source)
        self.assertIn("document.querySelectorAll('.quick-grid .quick-link')", self.source)
        self.assertIn("role','status'", self.source)
        self.assertIn("e.key==='Enter'", self.source)
        self.assertIn("ਕੋਈ ਮਿਲਦੀ ਸੇਵਾ ਨਹੀਂ ਮਿਲੀ", self.source)

    def test_no_common_secret_assignment_in_frontend(self):
        patterns = [
            r"(?i)sk-[A-Za-z0-9_-]{20,}",
            r"(?i)TAVILY_API_KEY\s*[:=]\s*['\"][^'\"]+",
            r"(?i)OPENAI_API_KEY\s*[:=]\s*['\"][^'\"]+",
        ]
        for pattern in patterns:
            self.assertIsNone(re.search(pattern, self.source),
                              f"Possible hard-coded secret matched: {pattern}")

    def test_personal_memory_is_local_and_consent_gated(self):
        self.assertIn('id="personal-ai-memory"', self.source)
        self.assertIn("function pamSave()", self.source)
        self.assertIn("function pamDelete(id)", self.source)
        self.assertIn("function pamClearAll()", self.source)
        self.assertIn("function pamExport()", self.source)
        self.assertIn("localStorage.setItem(PAM_KEY", self.source)
        self.assertIn("if(!document.getElementById('pamConsent').checked)", self.source)
        self.assertIn("slice(0,30)", self.source)
        self.assertIn("ਕਿਸੇ server ਜਾਂ AI ਨੂੰ ਨਹੀਂ ਭੇਜੀ ਜਾਂਦੀ", self.source)

    def test_cloud_memory_blueprint_documents_security_gates(self):
        from pathlib import Path
        blueprint = Path(__file__).resolve().parents[1] / "SECURE_ACCOUNT_CLOUD_SYNC_BLUEPRINT.md"
        content = blueprint.read_text(encoding="utf-8")
        for required in ["not implemented or live", "row level security", "auth.uid()", "ai_use_allowed", "two-user integration test", "service-role credentials", "not describe local-only memory as cloud-synced"]:
            self.assertIn(required.lower(), content.lower())

    def test_business_cashflow_forecast_has_validated_inputs_and_12_months(self):
        self.assertIn('id="business-cashflow-planner"', self.source)
        self.assertIn('function businessCashflowCalculate()', self.source)
        self.assertIn('function businessCashflowReset()', self.source)
        self.assertIn('for(let month=1;month<=12;month++)', self.source)
        self.assertIn('firstNegative', self.source)
        self.assertIn('id="bizCashflowResult" class="result" role="status" aria-live="polite"', self.source)
    def test_local_profile_export_import_is_validated_and_documented(self):
        self.assertIn('id="userImportFile" type="file" accept="application/json,.json"', self.source)
        self.assertIn('function userExportData()', self.source)
        self.assertIn('function userImportData(event)', self.source)
        self.assertIn("data.format!=='smart-seva-local-profile'", self.source)
        self.assertIn('file.size>50000', self.source)
        self.assertIn('localStorage.setItem(USER_FAV_KEY,JSON.stringify([...new Set(data.favourites)]))', self.source)
    def test_service_search_has_accessible_clear_control(self):
        self.assertIn('<div class="searchbox" role="search">', self.source)
        self.assertIn('id="search" type="search" aria-label=', self.source)
        self.assertIn('onclick="clearServiceSearch()"', self.source)
        self.assertIn('function clearServiceSearch()', self.source)
        self.assertIn('[hidden]{display:none!important}', self.source)

    def test_unique_html_ids_and_keyboard_skip_link(self):
        all_ids = re.findall(r'\bid="([^"]+)"', self.source)
        duplicates = sorted({item for item in all_ids if all_ids.count(item) > 1})
        self.assertFalse(duplicates, f"Duplicate HTML IDs: {duplicates}")
        self.assertIn('class="skip-link" href="#main-content"', self.source)
        self.assertIn('<main id="main-content"', self.source)
        self.assertIn('id="careerSkill"', self.source)
        self.assertIn('id="examCategory"', self.source)
        self.assertIn('id="interviewCategory"', self.source)

    def test_service_worker_never_caches_api_or_unknown_routes(self):
        worker = (ROOT / "sw.js").read_text(encoding="utf-8")
        self.assertIn('CACHE_NAME = "smart-seva-ai-v5"', worker)
        self.assertIn('url.pathname.startsWith("/api/")', worker)
        self.assertIn('url.origin !== self.location.origin', worker)
        self.assertIn('if (request.method !== "GET") return', worker)
        self.assertIn('if (!STATIC_ASSET.test(url.pathname)) return', worker)
        self.assertNotIn('caches.match("./index.html")', worker.split('if (!STATIC_ASSET.test(url.pathname)) return;')[1])


    def test_pwa_manifest_and_cached_core_assets_are_valid(self):
        import json
        manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
        self.assertEqual(manifest.get("name"), "SMART SEVA AI")
        self.assertEqual(manifest.get("short_name"), "SMART SEVA")
        self.assertEqual(manifest.get("start_url"), "./")
        self.assertEqual(manifest.get("display"), "standalone")
        self.assertIn(manifest.get("lang"), {"pa", "hi", "en"})
        self.assertTrue(manifest.get("icons"))
        for icon in manifest["icons"]:
            icon_path = icon.get("src", "")
            self.assertTrue(icon_path and (ROOT / icon_path).is_file(), f"Missing PWA icon: {icon_path}")
        worker = (ROOT / "sw.js").read_text(encoding="utf-8")
        for asset in ["./", "./index.html", "./manifest.json", "./icon.svg"]:
            self.assertIn(asset, worker)
            if asset != "./":
                self.assertTrue((ROOT / asset.removeprefix("./")).is_file(), f"Missing core asset: {asset}")
        self.assertIn('rel="manifest" href="manifest.json"', self.source)

    def test_company_financial_competitor_comparison_validates_and_compares_ratios(self):
        self.assertIn('id="company-financial-competitor"', self.source)
        self.assertIn('id="fcRevenueA"', self.source)
        self.assertIn('id="fcCurrentLiabilitiesB"', self.source)
        self.assertIn('function companyFinancialCompare()', self.source)
        self.assertIn('function companyFinancialReset()', self.source)
        self.assertIn('function fcEscape(s)', self.source)


    def test_global_business_industry_research_has_validated_market_comparison_and_sources(self):
        self.assertIn('id="global-business-industry-research"', self.source)
        self.assertIn('id="gbrCountryA"', self.source)
        self.assertIn('id="gbrSizeB"', self.source)
        self.assertIn('function globalBusinessCompare()', self.source)
        self.assertIn('function globalBusinessReset()', self.source)
        self.assertIn('https://stat.unido.org/', self.source)
        self.assertIn('https://comtradeplus.un.org/', self.source)


    def test_global_company_opportunity_finder_has_profile_validation_scorecard_and_official_sources(self):
        self.assertIn('id="global-company-opportunity-finder"', self.source)
        self.assertIn('id="gcoName"', self.source)
        self.assertIn('id="gcoStartupCost"', self.source)
        self.assertIn('function globalCompanyAssess()', self.source)
        self.assertIn('function globalCompanyReset()', self.source)
        self.assertIn('https://www.mca.gov.in/', self.source)
        self.assertIn('https://www.sec.gov/edgar/search/', self.source)


    def test_global_startup_investment_partnership_centre_has_planner_readiness_and_due_diligence(self):
        self.assertIn('id="global-startup-investment-partnership"', self.source)
        self.assertIn('id="gsiName"', self.source)
        self.assertIn('id="gsiChecks"', self.source)
        self.assertIn('function gsiBuildLaunchPlan()', self.source)
        self.assertIn('function gsiScoreReadiness()', self.source)
        self.assertIn('function gsiPartnerReview()', self.source)
        self.assertIn('https://www.startupindia.gov.in/', self.source)


    def test_global_export_import_trade_centre_has_costing_checklist_and_market_comparison(self):
        self.assertIn('id="global-export-import-trade-centre"', self.source)
        self.assertIn('id="eitProduct"', self.source)
        self.assertIn('id="eitDocs"', self.source)
        self.assertIn('function eitCalculateCost()', self.source)
        self.assertIn('function eitCheckReadiness()', self.source)
        self.assertIn('function eitCompareMarkets()', self.source)
        self.assertIn('https://www.dgft.gov.in/', self.source)


    def test_global_supply_chain_logistics_centre_has_inventory_cost_supplier_and_tracking(self):
        self.assertIn('id="global-supply-chain-logistics-centre"', self.source)
        self.assertIn('id="scItem"', self.source)
        self.assertIn('id="scTracking"', self.source)
        self.assertIn('function scInventoryPlan()', self.source)
        self.assertIn('function scLogisticsCost()', self.source)
        self.assertIn('function scSupplierScore()', self.source)
        self.assertIn('function scShipmentUpdate()', self.source)
        self.assertIn('https://www.gs1.org/', self.source)


    def test_global_manufacturing_centre_has_validated_capacity_quality_and_cost_analysis(self):
        self.assertIn('id="global-manufacturing-industrial-automation"', self.source)
        self.assertIn('id="gmPlanned"', self.source)
        self.assertIn('id="gmGood"', self.source)
        self.assertIn('function gmAnalyse()', self.source)
        self.assertIn('function gmReset()', self.source)
        self.assertIn('https://www.unido.org/', self.source)


    def test_global_environment_centre_validates_emissions_water_waste_and_payback(self):
        self.assertIn('id="global-environment-sustainability-centre"', self.source)
        self.assertIn('id="esElectricity"', self.source)
        self.assertIn('id="esRecycled"', self.source)
        self.assertIn('function esAnalyse()', self.source)
        self.assertIn('function esReset()', self.source)
        self.assertIn('https://cpcb.nic.in/', self.source)


    def test_global_water_smart_agriculture_centre_has_validated_water_budget_and_crop_estimate(self):
        self.assertIn('id="global-water-smart-agriculture-centre"', self.source)
        self.assertIn('id="waRequirement"', self.source)
        self.assertIn('id="waAvailable"', self.source)
        self.assertIn('function waAnalyse()', self.source)
        self.assertIn('function waReset()', self.source)
        self.assertIn('https://cgwb.gov.in/', self.source)


    def test_global_healthcare_hospital_management_centre_has_capacity_beds_staff_and_inventory(self):
        self.assertIn('id="global-healthcare-hospital-management-centre"', self.source)
        self.assertIn('id="hcOccupied"', self.source)
        self.assertIn('id="hcDailyUse"', self.source)
        self.assertIn('function hcAnalyse()', self.source)
        self.assertIn('function hcReset()', self.source)
        self.assertIn('https://www.mohfw.gov.in/', self.source)

if __name__ == "__main__":
    unittest.main(verbosity=2)


def test_company_intelligence_analysis_has_performance_risk_and_growth():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="company-intelligence-analysis"' in html
    assert 'id="ciPrevRevenue"' in html
    assert 'id="ciCurrentProfit"' in html
    assert 'id="ciCashRisk"' in html
    assert 'id="ciComplianceRisk"' in html
    assert 'id="ciTargetRevenue"' in html
    assert "function companyIntelligenceAnalyse()" in html
    assert "function companyIntelligenceReset()" in html


def test_shared_contextual_ai_companion_is_attached_to_modules_and_uses_central_api():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    api = (ROOT / "functions/api/chat.js").read_text(encoding="utf-8")
    assert "function smartModuleAIInstall()" in html
    assert "fetch('/api/chat'" in html
    assert "healthcare" in api
    assert "environment_sustainability" in api


def test_global_university_management_centre_has_admission_fee_attendance_and_placement_planning():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="global-university-management-centre"' in html
    assert 'id="uniMarks"' in html
    assert 'id="uniAttended"' in html
    assert 'id="uniCreditsDone"' in html
    assert 'function uniAnalyse()' in html
    assert 'function uniReset()' in html
    assert 'https://www.ugc.gov.in/' in html

def test_global_school_digital_learning_centre_has_capacity_attendance_fees_and_learning_progress():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="global-school-digital-learning-centre"' in html
    assert 'id="schDaysAttended"' in html
    assert 'id="schAid"' in html
    assert 'id="schMarks"' in html
    assert 'function schAnalyse()' in html
    assert 'function schReset()' in html
    assert 'https://ncert.nic.in/' in html


def test_global_online_learning_library_research_centre_has_validated_trackers_and_resources():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="global-online-learning-library-research-centre"' in html
    assert 'id="olDone"' in html
    assert 'id="olRead"' in html
    assert 'id="olSources"' in html
    assert "function olAnalyse()" in html
    assert "function olReset()" in html
    assert "https://ndl.iitkgp.ac.in/" in html
    assert "https://doaj.org/" in html


def test_global_skill_development_training_certification_centre_has_assessment_budget_and_plan():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="global-skill-development-training-certification-centre"' in html
    assert 'id="sdTechnical"' in html
    assert 'id="sdCompletedHours"' in html
    assert 'id="sdBudget"' in html
    assert "function sdAnalyse()" in html
    assert "function sdReset()" in html
    assert "https://www.skillindiadigital.gov.in/" in html


def test_global_jobs_recruitment_employment_centre_has_funnel_skill_fit_and_interview_tools():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="global-jobs-recruitment-employment-centre"' in html
    assert 'id="jrApplicants"' in html
    assert 'id="jrHires"' in html
    assert 'id="jrSkills"' in html
    assert 'id="jrTechnicalInterview"' in html
    assert "function jrAnalyse()" in html
    assert "function jrReset()" in html
    assert "https://www.ncs.gov.in/" in html


def test_global_government_services_public_administration_centre_has_service_sla_workflow_and_budget():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="global-government-services-public-administration-centre"' in html
    assert 'id="govReceived"' in html
    assert 'id="govOverdue"' in html
    assert 'id="govSla"' in html
    assert 'id="govBudget"' in html
    assert "function govAnalyse()" in html
    assert "function govReset()" in html
    assert "https://pgportal.gov.in/" in html


def test_global_banking_insurance_financial_services_centre_has_loan_deposit_and_cover_tools():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="global-banking-insurance-financial-services-centre"' in html
    assert 'id="bfLoan"' in html
    assert 'id="bfDeposit"' in html
    assert 'id="bfIncome"' in html
    assert 'id="bfPremium"' in html
    assert "function bfAnalyse()" in html
    assert "function bfReset()" in html
    assert "https://www.rbi.org.in/" in html
    assert "https://irdai.gov.in/" in html


def test_global_legal_services_law_justice_centre_has_case_timeline_documents_and_resources():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="global-legal-services-law-justice-management-centre"' in html
    assert 'id="lawJurisdiction"' in html
    assert 'id="lawNextDate"' in html
    assert 'id="lawEvidence"' in html
    assert 'id="lawRulesVerified"' in html
    assert "function lawAnalyse()" in html
    assert "function lawReset()" in html
    assert "https://www.indiacode.nic.in/" in html
    assert "https://ecourts.gov.in/" in html


def test_global_agriculture_dairy_livestock_food_processing_centre_has_crop_dairy_and_processing_tools():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="global-agriculture-dairy-livestock-food-processing-centre"' in html
    assert 'id="agArea"' in html
    assert 'id="agAnimals"' in html
    assert 'id="agMilk"' in html
    assert 'id="agRaw"' in html
    assert "function agAnalyse()" in html
    assert "function agReset()" in html
    assert "https://www.fssai.gov.in/" in html
    assert "https://www.nddb.coop/" in html


def test_global_real_estate_construction_infrastructure_property_centre_has_budget_material_rental_and_maintenance_tools():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="global-real-estate-construction-infrastructure-property-management-centre"' in html
    assert 'id="reArea"' in html
    assert 'id="reCementBags"' in html
    assert 'id="reRent"' in html
    assert 'id="reMaintenanceBudget"' in html
    assert "function reAnalyse()" in html
    assert "function reReset()" in html
    assert "https://bis.gov.in/" in html
    assert "https://rera.gov.in/" in html


def test_global_transport_vehicles_aviation_smart_mobility_centre_has_fleet_ev_maintenance_and_capacity_tools():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="global-transport-vehicles-aviation-smart-mobility-centre"' in html
    assert 'id="tmVehicles"' in html
    assert 'id="tmEvCount"' in html
    assert 'id="tmServiceInterval"' in html
    assert 'id="tmSeats"' in html
    assert "function tmAnalyse()" in html
    assert "function tmReset()" in html
    assert "https://parivahan.gov.in/" in html
    assert "https://www.dgca.gov.in/" in html


def test_global_tourism_travel_hotels_hospitality_centre_has_trip_hotel_tour_and_staffing_tools():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="global-tourism-travel-hotels-hospitality-management-centre"' in html
    assert 'id="thPeople"' in html
    assert 'id="thOccupied"' in html
    assert 'id="thGuests"' in html
    assert 'id="thCapacity"' in html
    assert "function thAnalyse()" in html
    assert "function thReset()" in html
    assert "https://tourism.gov.in/" in html
    assert "https://www.incredibleindia.gov.in/" in html
