import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, ArrowLeft } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { PageBanner } from "@/components/ui/PageBanner";
import { CTASection } from "@/components/ui/CTASection";
import { siteImages } from "@/lib/images";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo";
import { getBlogPost, getBlogSlugs } from "@/content/blog";
import { formatDate } from "@/lib/utils";
import type { ReactNode } from "react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return createMetadata({
    title: post.title,
    description: post.metaDescription ?? post.excerpt,
    path: `/blog/${slug}`,
    keywords: post.tags,
  });
}

function getArticleContent(slug: string): string[] {
  const contentMap: Record<string, string[]> = {
    "corn-starch-drying-moisture-control": [
      "Corn starch is highly hygroscopic, so moisture control affects both drying efficiency and finished-product stability. If final moisture drifts too high, starch can cake, spoil, or lose storage stability. If it drifts too low, plants may waste energy and reduce process efficiency without gaining any quality benefit.",
      "In many starch plants, moisture is still judged by intermittent sampling or operator experience. This creates a delay between what is happening in the dryer and what the team knows about it, especially when material moisture changes quickly.",
      "An online NIR moisture analyzer installed at the dryer outlet or screw conveyor gives continuous feedback during production. Instead of waiting for periodic checks, operators can see moisture trends and adjust feed rate, air volume, or drying intensity much earlier.",
      "This type of setup is especially useful where one operator needs to support both drying and packaging, or where production wants a more consistent final-moisture window without adding more manual checks.",
      "The biggest value is usually practical rather than theoretical: more stable finished moisture, less operator guesswork, lower labor intensity, and better support for day-to-day process control.",
    ],
    "baking-soda-moisture-measurement-guide": [
      "In sodium bicarbonate production, moisture can vary significantly, while traditional testing often takes too long to help production in real time. Offline measurement may require many hours, which is too slow for active process correction.",
      "That time gap matters because drying conditions can shift long before lab data comes back. By the time operators confirm the actual moisture result, a large amount of product may already have moved further down the line.",
      "An online near-infrared moisture analyzer reduces that delay by measuring during production instead of after the fact. The value is not only faster data, but faster decisions: production can adjust drying conditions while material is still in process.",
      "For baking soda lines, this usually supports three goals at once: improve detection efficiency, reduce reliance on delayed manual testing, and hold final moisture in a narrower control band.",
      "When discussing a project, it helps to define the measurement point clearly, such as after primary drying, at the transfer section, or before final packaging. That makes it easier to match the instrument response time and output method to the process.",
    ],
    "nano-calcium-carbonate-drying-quality": [
      "Moisture control in nano calcium carbonate is tied directly to appearance, flowability, and drying cost. Poor control can create two opposite problems: too much moisture leads to agglomeration and weaker flow, while too little moisture can contribute to overheating and additive scorching.",
      "That balance matters because over-drying can reduce whiteness or cause yellowing, while high final moisture can make the powder less stable in storage and more difficult in downstream use.",
      "An online moisture analyzer helps by giving a continuous view of the drying endpoint instead of forcing the plant to rely only on periodic samples. This is especially helpful when the process is sensitive to small shifts in drying temperature or residence time.",
      "In practice, plants often use online moisture data to protect quality and control cost at the same time. The goal is not just to dry harder, but to dry to the right point consistently.",
      "For calcium carbonate projects, a good discussion usually includes the drying section, expected moisture window, product whiteness requirements, and whether the plant wants only indication or a signal that can be shared with the control system.",
    ],
    "ceramic-spray-drying-moisture-stability": [
      "In ceramic raw-material preparation, moisture affects granule shape, pore structure, surface hardness, and the stability of later forming steps. Spray-drying moisture conditions directly influence powder quality and eventually brick-body quality.",
      "When evaporation is unstable, plants may see more hollow particles, uneven granules, or wider variation in powder behavior. Periodic manual checks are often too slow to catch those swings before quality moves.",
      "Online moisture measurement gives a more continuous picture of the drying process. That makes it easier to stabilize the moisture profile through the spray-drying section and keep powder entering the next stage in a more consistent condition.",
      "This does not remove the need for process know-how, but it gives the operating team a much more useful signal than occasional manual testing. In many projects, the improvement is as much about process visibility as it is about final accuracy.",
      "For ceramic lines, it is usually worth discussing whether the target is tighter granule consistency, lower energy loss, fewer manual checks, or better forming stability, because that helps define the most useful installation point.",
    ],
    "washed-sand-moisture-for-concrete-batching": [
      "Washed sand moisture has a direct influence on actual water addition in concrete batching. Because mix ratios are commonly based on dry aggregate assumptions, changing sand moisture means the plant must also change added water if it wants stable concrete performance.",
      "This becomes harder during seasonal shifts, rain, or changing storage conditions. If moisture moves and batching water does not, the result can be unstable workability, strength variation, and more operator correction.",
      "Online moisture measurement helps by showing moisture changes continuously instead of relying only on occasional tests. That gives batching operators a faster basis for correcting water addition and keeping the process closer to target.",
      "There is also a clear labor benefit: when moisture information is easier to access, one operator can manage production with less routine manual checking and less dependence on repeated laboratory measurements.",
      "For sand and aggregate projects, the most useful planning details are usually conveyor location, material presentation, expected moisture range, and whether the plant wants real-time display only or integration into a batching workflow.",
    ],
    "how-to-choose-nir-vs-microwave-moisture-measurement": [
      "NIR and microwave methods solve different measurement problems, so the right choice usually depends more on installation conditions than on marketing language. A practical way to start is to ask what part of the material you need to measure and how the material is presented.",
      "NIR is often a good fit when you want non-contact measurement from above the product, especially on powders, granules, or exposed material surfaces. It works well when the goal is fast inline feedback without touching the product and where a sight-glass or clear measuring path is available.",
      "Microwave measurement becomes attractive when penetration depth matters more, such as on thicker bulk layers, denser material beds, or conveyor applications where surface-only information is not enough.",
      "You should also compare the moisture range, available installation space, environmental conditions, and how the signal will be used. Some projects only need a local display, while others need RS232, 4-20mA, Ethernet, or plant-level integration.",
      "In many real projects, the best next step is not choosing from a brochure alone, but reviewing the exact material, moisture target, installation distance, and control objective together before final selection.",
    ],
  };

  return contentMap[slug] ?? [
    "Industrial moisture measurement affects product quality, drying efficiency, and process stability in a wide range of bulk-solid and powder applications.",
    "Online measurement is most valuable when the process changes faster than manual sampling can keep up with.",
    "Contact us with your material, line layout, and target moisture range if you want help evaluating a suitable setup.",
  ];
}

function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary"
    >
      {children}
    </a>
  );
}

function PlasticResinMoistureTestingArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Start with the property the specification actually requires</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A resin-processing problem can be described as “moisture,” but the required result may be either water content or a defined thermal mass loss. That distinction matters before choosing an instrument. <SourceLink href="https://www.iso.org/standard/73834.html?browse=tc">ISO 15512:2019</SourceLink> specifies alternative methods for determining water in plastics in powder, granule, and finished-article forms. In contrast, <SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">USP &lt;731&gt; Loss on Drying</SourceLink> defines loss on drying as volatile matter driven off under specified conditions. Use the customer specification, material standard, or approved internal procedure to decide which property governs; do not relabel a loss-on-drying result as water content without supporting evidence.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The method choice is especially important for resins that may contain residual monomers, plasticizers, solvents, degradation products, or other volatile components. Heating can remove some of those materials together with water, while water-specific methods can have their own compatibility and interference limits. ASTM&apos;s <SourceLink href="https://store.astm.org/d6869-25.html">D6869 standard for Karl Fischer determination in plastics</SourceLink> notes that volatile components such as residual monomers and plasticizers can interfere with the iodine/water reaction. The practical conclusion is not that one method is universally better: it is that the material, method conditions, and intended decision must be evaluated together.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Match the laboratory method to the operating decision</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Method role</th><th className="px-4 py-3 font-semibold">What the result can support</th><th className="px-4 py-3 font-semibold">Decision limits to control</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Halogen loss on drying</th><td className="border-t border-border px-4 py-4">Rapid, sample-based routine control when a documented programme has been demonstrated to support the resin-specific decision.</td><td className="border-t border-border px-4 py-4">Reports mass lost under heating. Treat it as loss on drying unless comparison evidence supports a more specific use.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Water-specific laboratory method</th><td className="border-t border-border px-4 py-4">Specifications, release criteria, or investigations that explicitly require water content and name or justify a compatible method.</td><td className="border-t border-border px-4 py-4">Select the applicable standard method and assess sample form, volatile interference, extraction or vaporization conditions, and the expected range.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Online process measurement</th><td className="border-t border-border px-4 py-4">Continuous drying, transfer, or process-trend control where a live signal is needed before material reaches the laboratory.</td><td className="border-t border-border px-4 py-4">It observes material at the installed point and requires representative, time-aligned laboratory references for calibration and verification.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        An <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">ALZRO halogen moisture analyzer</Link> can be a useful rapid comparator for an approved resin procedure, but it does not turn every thermal mass loss into water content. Where operators need a continuous drying or conveying signal, an <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR measurement system</Link> has a different role: it follows the presented process material, while the laboratory method characterizes a collected test portion.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Control the sample path before comparing instruments</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Resin granules and powders can change before the test begins. Define the lot, hopper, dryer outlet, transfer point, or finished package that the result represents; then define the collection window, container, closure, hold time, reduction or homogenization step, and test portion. Eurachem&apos;s <SourceLink href="https://eurachem.org/images/stories/Guides/pdf/VaMPIS_2024_EN_v1.pdf">2024 guidance on validation including sampling</SourceLink> treats sampling, preservation, physical preparation, and analysis as one measurement procedure because each can affect the final decision. A clean analyzer and repeatable pan loading cannot correct a sample that gained or lost water in handling.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li>Record the resin identity, grade, lot, additives or regrind status, and the process point represented.</li>
        <li>Use a container and closure suited to the material&apos;s handling risk, and record the maximum permitted time before preparation and testing.</li>
        <li>Prepare independent portions from representative material; do not create apparent precision by repeatedly loading one already-conditioned portion.</li>
        <li>Keep the reporting basis, result units, method version, and acceptance decision with the raw test record.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Prove a halogen programme before using it for a resin decision</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:font-semibold marker:text-accent">
        <li><strong>Define the intended use.</strong> State whether the result supports dryer adjustment, incoming inspection, release, troubleshooting, or a reference value for an online model. Retain any customer or standard method that is named for that decision.</li>
        <li><strong>Challenge the real material range.</strong> Include representative resin grades, lots, moisture conditions, and relevant formulation changes instead of validating only convenient, uniform pellets.</li>
        <li><strong>Compare independently prepared portions.</strong> Run the proposed halogen programme alongside the approved comparator method, with the same controlled sampling and preservation plan.</li>
        <li><strong>Evaluate both agreement and variability.</strong> A close average does not prove that individual portions are repeatable enough for the specification or control action. Establish acceptance and investigation rules before reviewing results.</li>
        <li><strong>Set re-evaluation triggers.</strong> Review the method after material, additive, regrind, drying, sampling, or specification changes that could alter the relationship between thermal mass loss and the required property.</li>
      </ol>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        ISO 15512 describes several water-determination approaches rather than one universal plastic test, and its method applicability depends on the sample and potential volatile effects. That is a useful warning against copying a temperature or endpoint from a different polymer. For halogen method development, use ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-method-development-validation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">material-specific validation workflow</Link>; for a decision between continuous process data and sample testing, read the <Link href="/resources/online-vs-halogen-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online-versus-halogen comparison</Link>.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a plastic-resin moisture decision, start with the exact required property and method—not with a preferred instrument. Use a water-specific method when the specification requires water or the resin&apos;s volatile behavior makes loss on drying ambiguous. Use a halogen analyzer when representative comparison data show that the defined programme is fit for the practical decision, and retain the result&apos;s loss-on-drying identity. If a process needs both immediate control and defensible laboratory checks, connect the online signal to a controlled reference-sampling plan. <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">Request a sample and method evaluation</Link> with the resin grade, specification wording, expected range, present test method, and proposed process point.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.iso.org/standard/73834.html?browse=tc">ISO 15512:2019, Plastics — Determination of water content</SourceLink>. Scope, sample forms, alternative water-determination methods, and volatile-compound limitations.</li>
        <li><SourceLink href="https://store.astm.org/d6869-25.html">ASTM D6869-25, Coulometric and Volumetric Determination of Moisture in Plastics Using the Karl Fischer Reaction</SourceLink>. Water-specific plastics testing and volatile-interference context.</li>
        <li><SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">USP–NF &lt;731&gt;, Loss on Drying</SourceLink>. General definition of thermal loss on drying as volatile matter driven off under specified conditions.</li>
        <li><SourceLink href="https://eurachem.org/images/stories/Guides/pdf/VaMPIS_2024_EN_v1.pdf">Eurachem/CITAC, Validation of Measurement Procedures that Include Sampling (2024)</SourceLink>. Integrated treatment of sampling, preservation, preparation, analysis, uncertainty, and fitness for purpose.</li>
      </ul>
    </>
  );
}

function HalogenMethodTransferArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Transfer the complete procedure, not a temperature setting</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A method transfer is appropriate when an established loss-on-drying procedure moves to a receiving laboratory, another analyzer, or a controlled workflow that could change how the procedure is performed or interpreted. It is not a shortcut for developing a new method, nor is it the same as a routine balance or heater check. USP <SourceLink href="https://doi.usp.org/USPNF/USPNF_M5511_04_01.html">&lt;1224&gt; Transfer of Analytical Procedures</SourceLink> defines transfer as a documented process that qualifies a receiving laboratory to perform a procedure as intended. That chapter is written for its own scope; use the principle with the laboratory&apos;s applicable specification, customer requirement, and quality system rather than treating it as a universal industrial-laboratory rule.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a halogen analyzer, the transferable procedure includes the material definition, sampling and preservation, preparation, sample mass and pan loading, heating programme, endpoint, calculation, reporting basis, data handling, and decision rule. A matching displayed temperature alone does not establish that two laboratories generate comparable loss-on-drying results. If the approved method is an oven method, a water-specific method, or a named standard, retain that method&apos;s requirements and use its formal change process.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">First decide which activity you actually need</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Situation</th><th className="px-4 py-3 font-semibold">Primary question</th><th className="px-4 py-3 font-semibold">Appropriate evidence</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Routine verification</th><td className="border-t border-border px-4 py-4">Is the established instrument still functioning within the laboratory&apos;s approved checks?</td><td className="border-t border-border px-4 py-4">Documented mass, heating, and any whole-system checks for the actual instrument and quality plan.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Method transfer</th><td className="border-t border-border px-4 py-4">Can the receiving laboratory or analyzer perform the unchanged, approved procedure for its intended decision?</td><td className="border-t border-border px-4 py-4">Risk assessment, controlled procedure handover, trained users, and comparative evidence using representative material.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Method change or redevelopment</th><td className="border-t border-border px-4 py-4">Has the sample path, heating programme, endpoint, reporting basis, material, or intended use changed?</td><td className="border-t border-border px-4 py-4">A documented change assessment and the level of development, comparison, or revalidation justified by the risk.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Online-model work</th><td className="border-t border-border px-4 py-4">Does a laboratory result represent the time-aligned process material used for calibration or verification?</td><td className="border-t border-border px-4 py-4">A defined pairing, sampling, preservation, timing, and comparator plan in addition to laboratory method evidence.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        ICH Q2(R2) states that, when a validated analytical procedure is transferred to another laboratory, the appropriate evidence may include partial or full revalidation, comparative analysis of representative samples, or a justification for no additional transfer experiments. <SourceLink href="https://database.ich.org/sites/default/files/ICH_Q2%28R2%29_Guideline_2023_1130.pdf">Its transfer section</SourceLink> is pharmaceutical guidance, but it gives a useful risk-based model: identify the procedure characteristics affected by the change and choose evidence proportionate to the decision at risk. It does not prescribe one generic duplicate count or acceptance percentage for every thermal moisture application.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Build the transfer plan before testing routine material</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:font-semibold marker:text-accent">
        <li><strong>Write the intended use and decision:</strong> state whether the result supports incoming inspection, process adjustment, release, complaint investigation, or an online moisture reference. Record the required property and basis: a thermal loss-on-drying result is not automatically a water result.</li>
        <li><strong>Freeze the sending procedure:</strong> identify the approved method revision, sample source and hold time, preparation, pan, portion-mass range, heating programme, endpoint, calculation, report format, and acceptance or escalation rule. Preserve the source records and any known material limitations.</li>
        <li><strong>Map the differences:</strong> document the receiving analyzer model and software, accessories, environment, analyst training, sample logistics, data system, and applicable local requirements. Classify changes that could affect sampling, weighing, heat transfer, endpoint behavior, or reporting.</li>
        <li><strong>Select representative material deliberately:</strong> cover the material states and decision range that matter, including relevant grades, particle sizes, formulations, or low/typical/high moisture conditions. Do not declare transfer success from one convenient, homogeneous sample.</li>
        <li><strong>Predefine the comparison:</strong> specify independent preparation, run order, blinding where practical, records to retain, the precision and agreement calculations, investigation process, and acceptance rule before reviewing results.</li>
        <li><strong>Approve, train, and monitor:</strong> release the receiving procedure only after the designated technical and quality review. Retain the transfer report, train users to the controlled version, and trend early routine performance for evidence that was not visible in the study.</li>
      </ol>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Eurachem&apos;s <SourceLink href="https://www.eurachem.org/index.php/publications/guides/mv">2025 method-validation guide</SourceLink> describes fitness for purpose, verification, sampling, sample handling, validation characteristics, and documentation as connected parts of method evidence. Use it to structure the plan, but obtain competent quality or regulatory review when a specification, accreditation scope, customer contract, or regulated product defines stricter requirements.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Compare results without hiding a changed measurand</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The comparison should test the result that routine users will actually report. Collect and preserve material under the approved sampling plan, prepare independent portions, record the pan load and programme, and retain the individual result and drying curve where available. Review both the average difference and the spread of results in the decision range. A close average can conceal poor portion-to-portion precision; a consistent difference can be meaningful even when each laboratory is internally repeatable.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Do not silently “correct” a receiving result to force agreement. First investigate whether the two laboratories used the same sample state, reporting basis, programme, endpoint, and calculation. If the transfer includes a change to any of those elements, record it as a method change and decide whether bridging, partial revalidation, or a new material-specific development study is needed. ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-method-development-validation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">method-development workflow</Link> explains how to establish a procedure when the method itself is changing.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Keep transfer evidence separate from instrument and online evidence</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Before transfer testing, confirm that the receiving <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen moisture analyzer</Link> has completed the laboratory&apos;s approved weighing, heating, and maintenance checks. Those checks support instrument readiness, but do not by themselves show that the laboratory procedure transfers. Conversely, a successful transfer does not replace ongoing routine verification. Use the <Link href="/blog/halogen-moisture-analyzer-routine-verification" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">risk-based verification plan</Link> for the continuing control of the instrument.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        If the laboratory value will calibrate or verify an online NIR or microwave system, add the process dimension explicitly. A transferred procedure can still fail as an online reference when the collected portion, sensor average, travel delay, sealing, or laboratory hold time do not describe the same material interval. Apply ALZRO&apos;s <Link href="/blog/online-moisture-analyzer-reference-sampling-plan" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">reference-sampling plan</Link> before accepting an apparent online-model disagreement as a sensor issue.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Transfer-readiness checklist</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li>The approved source procedure, intended decision, reporting basis, and change scope are documented.</li>
        <li>The receiving analyzer, accessories, users, environment, data path, and sample logistics have been assessed.</li>
        <li>Representative material and independently prepared portions cover the real decision range.</li>
        <li>The comparison protocol, records, and acceptance or investigation rules were approved before results were reviewed.</li>
        <li>The laboratory has distinguished an unchanged-procedure transfer from a procedure revision or an online-reference sampling study.</li>
        <li>Quality review, training, controlled documents, early-use monitoring, and re-evaluation triggers are defined.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Transfer a halogen loss-on-drying method only after confirming what is unchanged, what has changed, and what decision the result must support. Use representative material, independent portions, predefined evidence, and a formal record rather than copying a temperature and accepting a few convenient duplicates. When the procedure or the material path changes, treat that as change control—not a routine transfer. For a new AL-1201 method, a laboratory move, or an online-reference workflow, request a <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">method evaluation</Link> with the current procedure, material, decision range, and comparator data.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://doi.usp.org/USPNF/USPNF_M5511_04_01.html">USP–NF &lt;1224&gt;, Transfer of Analytical Procedures</SourceLink>. Definition and documented-transfer framework for qualifying a receiving laboratory to perform an originating procedure as intended.</li>
        <li><SourceLink href="https://database.ich.org/sites/default/files/ICH_Q2%28R2%29_Guideline_2023_1130.pdf">ICH Q2(R2), Validation of Analytical Procedures (2023)</SourceLink>. Lifecycle and transfer considerations, including comparative analysis and risk-based partial or full revalidation.</li>
        <li><SourceLink href="https://www.eurachem.org/index.php/publications/guides/mv">Eurachem, The Fitness for Purpose of Analytical Methods (2025)</SourceLink>. Generic guidance on fitness for purpose, method verification and validation, sampling, sample handling, and documentation.</li>
        <li><SourceLink href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q7a-good-manufacturing-practice-guidance-active-pharmaceutical-ingredients">FDA Q7A Good Manufacturing Practice Guidance</SourceLink>. Change-control context for regulated API manufacturing; apply only where its scope and the laboratory&apos;s obligations are relevant.</li>
      </ul>
    </>
  );
}

function HalogenTroubleshootingArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Protect the decision before trying to fix the number</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Do not immediately change the drying programme, average the result away, or adjust an online model. First identify the affected lot or process interval, preserve the raw instrument record, and follow the laboratory&apos;s approved hold, release, deviation, or confirmation procedure. A halogen analyzer reports mass lost from a prepared portion under defined heating conditions. ASTM <SourceLink href="https://store.astm.org/e1868-26.html">E1868-26</SourceLink> describes loss on drying as mass driven off under specified temperature-and-time conditions; it does not identify the material lost. An unexpected value can therefore originate in the sample, the stated procedure, the measurement environment, or the instrument—and it may still be a real change in the material.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Start with the result definition. Confirm the material and lot, sampling point and time, sample state, container, hold time, portion mass, programme, endpoint, reporting basis, units, analyst, and any transcription into a LIMS, spreadsheet, or online-reference file. If a contract, product specification, customer method, or regulation names the method or acceptance rule, do not replace it with an improvised rerun. Record the original observation and the reason for every investigation step.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Use a controlled diagnostic sequence</h2>
      <div className="mb-6 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[720px] border-collapse bg-white text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Observed pattern</th><th className="px-4 py-3 font-semibold">First evidence to review</th><th className="px-4 py-3 font-semibold">Next controlled action</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">One isolated unexpected result</th><td className="border-t border-border px-4 py-4">Sample identity, collection and sealing time, method selection, portion mass, calculation, and data entry.</td><td className="border-t border-border px-4 py-4">Follow the approved confirmation rule using a separately prepared portion; retain both records and do not overwrite the first value.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Wide spread between portions</th><td className="border-t border-border px-4 py-4">Homogeneity, particle size, segregation, sample condition, pan loading, start time, and repeat procedure.</td><td className="border-t border-border px-4 py-4">Investigate the sampling and preparation path before declaring the analyzer inaccurate.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">A consistent shift over several runs</th><td className="border-t border-border px-4 py-4">Recent check results, method or material changes, operator and laboratory conditions, cleaning, and maintenance history.</td><td className="border-t border-border px-4 py-4">Trend the evidence; perform the approved weighing, heating, or whole-system checks and escalate per the quality procedure.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Laboratory and online data disagree</th><td className="border-t border-border px-4 py-4">Property and basis, sensor averaging interval, material travel time, sample point, timestamps, and sample preservation.</td><td className="border-t border-border px-4 py-4">Treat the pair as a sampling-and-timing investigation, not automatic proof of a sensor or laboratory fault.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        NIST&apos;s measurement-process guidance recommends repeating a controlled measurement sequence to distinguish a chance event or setup glitch from a persistent change, then examining recent data for drift. <SourceLink href="https://itl.nist.gov/div898/handbook/mpc/section2/mpc224.htm">Its remedial-action framework</SourceLink> is a useful general model for laboratory investigations; apply the acceptance rule and disposition process defined by the quality system rather than treating a repeat as permission to discard an inconvenient original result.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Rule out sample and method causes first</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Moisture can change between the process or lot and the pan. Check whether the material was warm, hygroscopic, volatile-containing, non-uniform, crusted, segregated, or held in a different container or for a different time. Review whether a new grade, supplier, particle-size distribution, blend ratio, or process condition changed the portion that the laboratory received. Eurachem&apos;s uncertainty guidance treats sampling, sample preparation, calibration, analysis, data processing, and result interpretation as potential contributions to an analytical result. <SourceLink href="https://www.eurachem.org/images/stories/Guides/pdf/QUAM2012_P1.pdf">That structure</SourceLink> helps prevent an instrument-only diagnosis when the material path changed first.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Verify the method revision:</strong> confirm the documented programme, sample mass range, pan or accessory, endpoint, calculation, and reporting basis—not a remembered setting or another product&apos;s recipe.</li>
        <li><strong>Compare independent portions:</strong> use separately prepared portions drawn according to the approved plan. Reheating one pan does not test portion-to-portion or sampling variation.</li>
        <li><strong>Look for thermal behavior:</strong> boiling, spattering, skin formation, oxidation, or decomposition can change a thermal mass-loss result. Do not solve those observations by casually relabelling loss on drying as water.</li>
        <li><strong>Preserve the comparator boundary:</strong> if an oven or water-specific method is named, use the documented comparison or investigation plan. A different thermal profile may legitimately produce a different result.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-sample-preparation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sample-preparation guide</Link> covers representative increments, sealing, reduction, and hold time. For a formal method change or a disagreement with an oven procedure, use the <Link href="/blog/halogen-moisture-analyzer-vs-oven-drying" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen-versus-oven comparison framework</Link> instead of changing settings during routine testing.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Check the environment and the instrument with approved evidence</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        When sample identity and method execution are controlled, review the measurement conditions. Air currents, vibration, unstable support, thermal disequilibrium, low humidity that promotes electrostatic effects, contamination, and operator handling can affect weighing. NIST&apos;s Good Measurement Practice on weighing identifies environmental control, air currents, thermal equilibrium, electrostatic fields, and handling as potential error sources. <SourceLink href="https://www.nist.gov/system/files/documents/2019/05/14/gmp-10-weighing-operation-factors-20190506.pdf">Use it as weighing context</SourceLink>, not as a universal laboratory setpoint for every analyzer.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Then use only the checks and acceptance criteria approved for the actual instrument and laboratory: a suitable mass check for the weighing function, the applicable heating or temperature check, and any validated whole-system check. A published METTLER TOLEDO operating manual, for example, lists non-homogeneous samples, short drying, incomplete drying, overheating, boiling, dirty protective glass, unstable support, and vibration among possible contributors to non-repeatable results. <SourceLink href="https://www.mt.com/dam/P5/labtec/phased-out/1-documents/Moisture-Analyzer-HR/hr-hg_ba_en.pdf">That manual is an instrument-specific troubleshooting example</SourceLink>, not operating instructions or acceptance limits for an ALZRO analyzer.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Keep a small investigation record that can reveal trends</h2>
      <div className="mb-6 rounded-sm border border-border bg-surface p-6">
        <h3 className="text-lg font-bold text-primary">Unexpected-result checklist</h3>
        <ul className="mt-4 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
          <li>Original result, units, reporting basis, calculation, lot or process interval, and decision affected.</li>
          <li>Sample point, increment plan, collection and test timestamps, container, condition, hold time, and preparation details.</li>
          <li>Method revision, programme, endpoint, portion mass, pan loading, analyst, analyzer ID, and any departure from procedure.</li>
          <li>Laboratory conditions and observations: vibration, drafts, temperature difference, static, contamination, boiling, spattering, or surface skin.</li>
          <li>Approved functional-check results, service or cleaning history, comparable prior data, root-cause conclusion, and disposition.</li>
        </ul>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Review repeated events by pattern, not only by individual failure. NIST notes that changes in long-term variability can arise from environmental control, handling technique, or instrument degradation, while persistent changes in a check-standard result can indicate changes in the reference artifact, procedure, or measurement process. <SourceLink href="https://itl.nist.gov/div898/handbook/mpc/section2/mpc22.htm">Its control guidance</SourceLink> supports trending approved check data before deciding whether service, retraining, environmental correction, or method redevelopment is needed.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Treat an unexpected halogen result as evidence to investigate, not a number to tune away. Start with sample traceability and method execution, confirm according to the approved procedure, then use environment and instrument checks to narrow a persistent issue. When the result is paired with continuous process data, reconcile sample timing and basis before changing an online calibration; see ALZRO&apos;s <Link href="/blog/online-moisture-analyzer-reference-sampling-plan" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online reference-sampling plan</Link>. For a material-specific test review, request a <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">method evaluation</Link> with the material, approved method, recent raw results, sample path, and the decision at risk.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://store.astm.org/e1868-26.html">ASTM E1868-26, Standard Test Methods for Loss-On-Drying by Thermogravimetry</SourceLink>. Active standard listing describing loss on drying as mass lost under specified temperature-and-time conditions without determining the identity of the lost material.</li>
        <li><SourceLink href="https://itl.nist.gov/div898/handbook/mpc/section2/mpc224.htm">NIST/SEMATECH e-Handbook, Remedial Actions</SourceLink>. General framework for repeat measurement, data review, drift investigation, and corrective action after an out-of-control signal.</li>
        <li><SourceLink href="https://www.nist.gov/system/files/documents/2019/05/14/gmp-10-weighing-operation-factors-20190506.pdf">NIST Good Measurement Practice 10: Understanding Factors Affecting Weighing Operations</SourceLink>. Weighing context on environment, thermal equilibrium, air currents, electrostatics, and handling.</li>
        <li><SourceLink href="https://www.eurachem.org/images/stories/Guides/pdf/QUAM2012_P1.pdf">Eurachem/CITAC, Quantifying Uncertainty in Analytical Measurement</SourceLink>. Framework for identifying uncertainty contributions from sampling through interpretation.</li>
        <li><SourceLink href="https://www.mt.com/dam/P5/labtec/phased-out/1-documents/Moisture-Analyzer-HR/hr-hg_ba_en.pdf">METTLER TOLEDO HR/HG Moisture Analyzer Operating Instructions</SourceLink>. Instrument-specific example causes of non-repeatable results; consult the actual analyzer manual and approved laboratory procedure.</li>
      </ul>
    </>
  );
}

function HalogenRepeatabilityReproducibilityArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Measure the method, not only the instrument</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A completed heater or balance check shows that part of a <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen moisture analyzer</Link> is behaving as expected. It does not show whether independently prepared portions of the actual material will give results close enough for receiving, process, release, or calibration decisions. ISO <SourceLink href="https://www.iso.org/standard/69418.html">5725-1:2023</SourceLink> distinguishes trueness from precision and applies its principles to continuous-scale methods that return a single result. For a thermal loss-on-drying procedure, the measurement system includes the material, sampling and preparation, pan loading, heating programme, endpoint, analyst, instrument, and calculation—not the analyzer alone.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Start by writing the decision at risk. A method used to trend a dryer may tolerate more variation than one used near a customer acceptance limit. A result used as a reference for an online model needs controlled, time-aligned sampling as well as laboratory precision. Do not borrow a generic gauge R&amp;R limit from another product or measurement technology: the appropriate study size and acceptance rule depend on the material&apos;s variability, reporting range, specification margin, and consequence of an incorrect classification.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Separate the kinds of variation before calculating a percentage</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Question</th><th className="px-4 py-3 font-semibold">Study condition</th><th className="px-4 py-3 font-semibold">What it can reveal</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Repeatability</th><td className="border-t border-border px-4 py-4">Same documented method, analyst, analyzer, laboratory, and short time interval; use separate, independently prepared portions where the material permits.</td><td className="border-t border-border px-4 py-4">Short-term spread from pan loading, thermal operation, calculation, and remaining within-run sample variation.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Intermediate precision</th><td className="border-t border-border px-4 py-4">Deliberately include routine, within-laboratory changes such as day, analyst, analyzer, or normal environmental condition, and record exactly what changed.</td><td className="border-t border-border px-4 py-4">Whether a result remains usable beyond one favorable shift or operator.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Bias or comparator agreement</th><td className="border-t border-border px-4 py-4">Compare with an appropriate accepted value or approved reference procedure across the material and range that drive decisions.</td><td className="border-t border-border px-4 py-4">A persistent difference that precision alone cannot expose; agreement does not make two differently defined measurands identical.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Sampling and preparation</th><td className="border-t border-border px-4 py-4">Collect, preserve, reduce, and prepare portions under the intended routine procedure rather than treating those steps as outside the study.</td><td className="border-t border-border px-4 py-4">Variation from a non-uniform lot or process stream that may dominate the laboratory readout.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        NIST defines repeatability as precision under the same procedure, operator, measuring system, conditions, location, and short time interval; reproducibility requires changed conditions to be specified. <SourceLink href="https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-d1-terminology">Its metrology terminology</SourceLink> is a useful guardrail against calling a single shift of duplicate runs “reproducibility.” In many plant laboratories, intermediate precision is the more practical question: what happens when normal operators, days, or instruments change within the same controlled method?
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Build a small study around the actual decision range</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:font-semibold marker:text-accent">
        <li><strong>Define the measurand and rule:</strong> state loss on drying or the approved property, reporting basis, range, specification or operating limit, and the action a result will trigger. Preserve a named oven or water method where that is the requirement.</li>
        <li><strong>Control the sample path:</strong> document the lot or process interval, increments, containers, hold time, homogenization or reduction, and portion preparation. ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-sample-preparation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sample-preparation guide</Link> explains why this is part of the measurement, not pre-test housekeeping.</li>
        <li><strong>Use independently prepared portions:</strong> do not repeatedly reheat the same pan or treat one well-mixed aliquot as proof of whole-method precision. Record sample mass, pan geometry, spreading, programme, endpoint, analyst, instrument, time, and any deviation.</li>
        <li><strong>Cover meaningful material states:</strong> include the low, typical, and high conditions that occur around the decision boundary, plus relevant grades, particle sizes, temperatures, or formulations. A study only at the center of the range can hide the variation that matters at the limit.</li>
        <li><strong>Predefine the analysis:</strong> specify the planned precision statistic, comparison approach, outlier-investigation process, and acceptance rule before viewing the results. Do not remove inconvenient values without an evidence-based investigation.</li>
      </ol>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        ASTM <SourceLink href="https://store.astm.org/standards/e691">E691-23</SourceLink> describes planning, conducting, and analyzing interlaboratory studies to establish a method&apos;s precision statement, including repeatability and reproducibility measures. A single site does not need to claim an interlaboratory precision statement to benefit from that discipline: write the protocol, retain raw results and conditions, investigate unusual observations, and distinguish the test method from the study protocol.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Judge capability against decision risk, not an inherited universal limit</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Review the observed spread alongside the distance from the decision limit and any reference-method difference. If routine variation is large enough that a result near the limit can reasonably change classification, the method needs a clearer decision rule, a larger guard band, a repeat or confirmation step, or further method work. If a consistent comparator difference appears, report it as bias under the studied conditions; do not relabel a loss-on-drying result as water or as an approved oven result merely because average values are close.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Eurachem&apos;s 2026 guide on uncertainty from in-house precision and recovery data identifies repeatability and intermediate precision as relevant sources when evaluating uncertainty from validation or quality-control data. <SourceLink href="https://eurachem.org/images/stories/Guides/pdf/MUPR_2026_EN_v01.pdf">Use that guidance</SourceLink> with the laboratory&apos;s applicable quality system and competent statistical review; it does not provide a universal performance target for every thermal moisture method. Eurachem&apos;s <SourceLink href="https://www.eurachem.org/images/stories/Guides/pdf/VaMPIS_2024_EN_v1.pdf">2024 sampling-validation guide</SourceLink> likewise treats primary sampling and physical preparation as part of the complete procedure.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Keep laboratory capability separate from online-model capability</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A capable laboratory method is a necessary but incomplete foundation for online NIR or microwave calibration. The online signal sees material at an installed process point, while the laboratory result describes a collected portion. Before using the halogen result as a reference, define the sensor average, material travel time, sample increments, sealing, laboratory hold time, matching reporting basis, and response to disagreement. Follow ALZRO&apos;s <Link href="/blog/online-moisture-analyzer-reference-sampling-plan" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">reference-sampling plan</Link> so an apparent sensor residual is not actually a timing or sampling mismatch.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Routine analyzer checks still have a separate purpose: they help detect drift before it reaches a method study. Maintain the documented mass, temperature, and whole-system checks described in the <Link href="/blog/halogen-moisture-analyzer-routine-verification" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">risk-based verification plan</Link>, then repeat a method-capability study after material, supplier, formulation, sample preparation, procedure, or decision-rule changes that could alter the result.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Do not approve a halogen moisture method from a calibration certificate or a small set of convenient duplicates alone. Define the business decision, study independently prepared portions across the real operating range, include normal within-laboratory changes, and compare to the approved method when bias evidence is needed. Use the results to create a practical decision rule and change-control plan. For a halogen test or online-reference project, request a <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sample and method evaluation</Link> with the material, current procedure, reporting basis, decision limit, and available reference data.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.iso.org/standard/69418.html">ISO 5725-1:2023, Accuracy (trueness and precision) of measurement methods and results — Part 1</SourceLink>. General principles and definitions for evaluating trueness and precision of continuous-scale measurement methods.</li>
        <li><SourceLink href="https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-d1-terminology">NIST Technical Note 1297, Appendix D1</SourceLink>. Definitions of repeatability and reproducibility and the conditions that distinguish them.</li>
        <li><SourceLink href="https://store.astm.org/standards/e691">ASTM E691-23, Conducting an Interlaboratory Study to Determine the Precision of a Test Method</SourceLink>. Study planning, data review, and repeatability/reproducibility precision-statement context.</li>
        <li><SourceLink href="https://eurachem.org/images/stories/Guides/pdf/MUPR_2026_EN_v01.pdf">Eurachem/CITAC, Uncertainty evaluation from precision and recovery data (2026)</SourceLink>. Repeatability and intermediate precision in uncertainty evaluation using in-house performance data.</li>
        <li><SourceLink href="https://www.eurachem.org/images/stories/Guides/pdf/VaMPIS_2024_EN_v1.pdf">Eurachem/EUROLAB/CITAC/Nordtest/AMC, Validation of Measurement Procedures that Include Sampling (2024)</SourceLink>. Primary sampling and physical preparation as parts of validating the complete procedure.</li>
      </ul>
    </>
  );
}

function WetBasisDryBasisReportingArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Name the property before comparing the number</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        “Moisture” is not enough information for a laboratory report, a certificate of analysis, or an online-model reference. State whether the value is wet-basis moisture, dry-basis moisture, water by a named method, or loss on drying; then state the method, sample state, and units. ISO <SourceLink href="https://committee.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/08/31/83191.html?browse=tc">18134-1:2022</SourceLink>, for example, specifies that as-received solid-biofuel moisture is reported on the total mass of the test sample—wet basis. That is a material-specific reference-method convention, not a universal rule for every product.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A halogen analyzer can provide a rapid thermal result, but the result should be described as loss on drying under the documented conditions unless the material method justifies another claim. USP <SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">&lt;731&gt; Loss on Drying</SourceLink> defines the value as volatile matter driven off under the specified conditions; it does not identify the lost matter as water. This distinction matters before converting, trending, or comparing the result with supplier data and an online signal.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Use the denominator that the requirement actually names</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Reported value</th><th className="px-4 py-3 font-semibold">Calculation basis</th><th className="px-4 py-3 font-semibold">What must accompany the result</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Wet-basis moisture</th><td className="border-t border-border px-4 py-4">Mass lost ÷ initial total sample mass × 100.</td><td className="border-t border-border px-4 py-4">The named method, as-received or other sample state, and confirmation that the loss represents the required property.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Dry-basis moisture</th><td className="border-t border-border px-4 py-4">Mass lost ÷ final dry-solids mass × 100.</td><td className="border-t border-border px-4 py-4">The named method, final-mass definition, and the dry-basis convention used by the specification or calculation.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Loss on drying</th><td className="border-t border-border px-4 py-4">Mass loss under the stated sample preparation, heating program, and endpoint; the calculation basis must be declared.</td><td className="border-t border-border px-4 py-4">Temperature or program, endpoint or duration, sample mass, preparation, reporting basis, and method revision.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Water by a named method</th><td className="border-t border-border px-4 py-4">The method-specific calculation and reporting convention.</td><td className="border-t border-border px-4 py-4">The named water method and any sample-treatment or interference controls required by that method.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a true gravimetric water result, wet basis uses water mass divided by wet sample mass; dry basis uses water mass divided by dry-solids mass. The USDA Forest Products Laboratory gives both definitions and the relationship between them in its <SourceLink href="https://www.fpl.fs.usda.gov/documnts/usda/ah188/chapter01.pdf">wood-drying handbook</SourceLink>. The arithmetic is general, but the reportable property is not: do not silently apply the equations to a thermal loss that may include non-water volatile material.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Convert only after the measurement basis is controlled</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        When the underlying result is suitable for conversion, use dry-basis moisture = wet-basis moisture ÷ (100 − wet-basis moisture) × 100. The reverse conversion is wet-basis moisture = dry-basis moisture ÷ (100 + dry-basis moisture) × 100. For example, 8.0% wet-basis moisture corresponds to about 8.7% dry basis; 8.0% dry-basis moisture corresponds to about 7.4% wet basis. Keep sufficient digits during the calculation, then apply the reporting and rounding rules in the approved procedure.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Never treat a conversion as a method comparison. Converting a laboratory result changes the denominator, not the sample, thermal program, sampling uncertainty, or identity of the material lost. A change from “8.0% wet basis” to “8.7% dry basis” is valid only when both values describe the same defined result. It does not prove agreement with an oven, a Karl Fischer method, or a supplier certificate using another procedure.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Prevent the four report failures that create false disagreements</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Basis omitted:</strong> a display value, spreadsheet cell, PLC tag, or certificate shows “moisture %” without wet basis, dry basis, or another defined basis.</li>
        <li><strong>Property renamed:</strong> a loss-on-drying value is relabelled as water without evidence that the specified thermal procedure is selective for water in that material.</li>
        <li><strong>Sample state changed:</strong> an as-received sample is compared with a cooled, conditioned, ground, or post-process sample without stating the difference.</li>
        <li><strong>Method conditions missing:</strong> the report does not identify the sample preparation, mass, heating conditions, endpoint, or method revision needed to reproduce the result.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Put the full result definition in the controlled method and in the data handoff. A practical record might read: “Loss on drying, 6.2% wet basis, as received; halogen method HM-07 rev. 3; 105°C endpoint; 5.0 g test portion.” If water is the required analyte, use the approved water-specific method name instead. ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-vs-karl-fischer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen versus Karl Fischer guide</Link> explains why those claims need to remain separate.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Build the reporting basis into the laboratory procedure</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Start with the decision:</strong> identify whether the value supports incoming acceptance, release, dryer adjustment, mass balance, supplier comparison, or calibration of an online signal.</li>
        <li><strong>State the measurand:</strong> define water, loss on drying, or another required property; include wet basis, dry basis, or another named reporting convention.</li>
        <li><strong>Control the sample state:</strong> record sampling point, collection time, container, maximum hold time, preparation, and the condition the result is intended to represent.</li>
        <li><strong>Fix the method conditions:</strong> document sample mass, pan loading, heating program, endpoint, replicates, calculation, rounding, and the acceptable repeat or investigation rule.</li>
        <li><strong>Preserve the definition in every system:</strong> carry the same property and basis into the LIMS, certificate, spreadsheet, PLC tag, online-model file, and deviation record.</li>
      </ol>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Sampling and physical preparation are not outside the measurement procedure. Eurachem&apos;s <SourceLink href="https://www.eurachem.org/index.php/60-publications/guides/535-gd-vampis-2024">VaMPIS guidance</SourceLink> treats both as part of validation of the complete procedure. That is especially relevant when a small halogen test portion is used to represent a variable lot or process stream. Use the related <Link href="/blog/halogen-moisture-analyzer-sample-preparation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sample-preparation workflow</Link> to define the path from lot or process interval to the analyzer pan.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Match the laboratory result to online data without changing its meaning</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        An online NIR or microwave system provides a continuous process measurement; a halogen result describes a collected test portion under its selected thermal method. Before using the laboratory number to train or verify an online model, specify the same property and reporting basis on both sides. Then pair the sample point, collection interval, material travel time, sample preservation, laboratory hold time, and online averaging window. A wet-basis process tag and a dry-basis laboratory column are not a valid pair until their definitions are reconciled.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The <Link href="/blog/online-moisture-analyzer-reference-sampling-plan" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online reference-sampling plan</Link> covers this timing and representativeness work in detail. Where the business question is whether to use continuous process measurement, laboratory testing, or both, ALZRO&apos;s <Link href="/resources/online-vs-halogen-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online-versus-halogen comparison</Link> can frame the selection.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Do not approve a moisture result that lacks its property, basis, method, and sample state. Keep the contractual or regulatory reporting convention where one is named; otherwise, select the basis that serves the decision and document it once across the laboratory and process-data workflow. A <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen moisture analyzer</Link> can deliver fast loss-on-drying data, but it does not determine the reporting basis or establish water specificity. For a method and measurement-basis review, request a <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">selection recommendation</Link> with the material, specification wording, current method, sample path, expected range, and intended decision.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">USP &lt;731&gt;, Loss on Drying</SourceLink>. Defines loss on drying as volatile matter driven off under specified conditions and distinguishes it from water determination where appropriate.</li>
        <li><SourceLink href="https://committee.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/08/31/83191.html?browse=tc">ISO 18134-1:2022, Solid biofuels — Determination of moisture content — Part 1: Reference method</SourceLink>. States that as-received solid-biofuel moisture is reported on the total test-sample mass, or wet basis; material-specific reference-method context.</li>
        <li><SourceLink href="https://www.fpl.fs.usda.gov/documnts/usda/ah188/chapter01.pdf">USDA Forest Products Laboratory, Wood Handbook: Properties of Wood Related to Drying</SourceLink>. Defines wet-basis and dry-basis moisture content and gives their conversion relationship; wood-material context.</li>
        <li><SourceLink href="https://www.eurachem.org/index.php/60-publications/guides/535-gd-vampis-2024">Eurachem/EUROLAB/CITAC/Nordtest/AMC, Validation of Measurement Procedures that Include Sampling (2024)</SourceLink>. Guidance on validating the complete measurement procedure, including sampling and physical sample preparation.</li>
      </ul>
    </>
  );
}

function OnlineMoistureReferenceSamplingArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Treat the online reading and laboratory result as one comparison system</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        An online NIR or microwave analyzer observes material at its installed process point; a laboratory method reports the condition of a collected portion under defined preparation and test conditions. A useful calibration or verification pair therefore needs more than two numbers. It needs an agreed property and reporting basis, a process point, a sampling procedure, a reference method, timestamps, transport and averaging delays, and an acceptance rule. ASTM <SourceLink href="https://store.astm.org/e1655-00.html">E1655</SourceLink> describes infrared multivariate calibration and validation as a relationship between spectra and accurately measured reference properties. It also requires the instrument to operate under its specified conditions; it does not make a convenient grab sample representative by default.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Begin by naming the decision: dryer adjustment, wet-feed diversion, trend alarm, lot verification, or product release. A continuous process trend can support a fast operating response, while the laboratory method may support a different quality or contractual decision. FDA&apos;s PAT guidance distinguishes in-line, on-line, and at-line measurements and notes that the analyzer, process equipment, and their interfaces need to produce data relevant and representative of the process or product attribute. <SourceLink href="https://www.fda.gov/media/71012/download">That principle</SourceLink> is broadly useful engineering guidance, although the document&apos;s regulatory context is pharmaceutical manufacturing.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Define the reference before collecting the first pair</h2>
      <div className="mb-6 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[720px] border-collapse bg-white text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3">Plan element</th><th className="px-4 py-3">What to document</th><th className="px-4 py-3">Failure if it is missing</th></tr>
          </thead>
          <tbody>
            <tr className="bg-white"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Property and basis</th><td className="border-t border-border px-4 py-3 text-muted">Moisture, water, or loss on drying; wet or dry basis; units; decision limit; intended use.</td><td className="border-t border-border px-4 py-3 text-muted">A valid result is compared with a different reported property or basis.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Reference method</th><td className="border-t border-border px-4 py-3 text-muted">Approved procedure, sample mass, preparation, container, maximum hold time, and any repeat rule.</td><td className="border-t border-border px-4 py-3 text-muted">Reference noise or method bias is mistaken for sensor error.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Paired material interval</th><td className="border-t border-border px-4 py-3 text-muted">Sensor point, sample point, increment pattern, sensor average, material travel time, and sample timestamp.</td><td className="border-t border-border px-4 py-3 text-muted">The sample and online value describe different material.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Decision rule</th><td className="border-t border-border px-4 py-3 text-muted">Expected agreement, investigation trigger, outlier handling, escalation owner, and change-control events.</td><td className="border-t border-border px-4 py-3 text-muted">The model is adjusted to chase normal process or laboratory variation.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Select the laboratory comparator for the property actually required. A <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen moisture analyzer</Link> can provide rapid, sample-based loss-on-drying data when the material-specific method is suitable. It does not automatically provide a water-specific result or make its value interchangeable with an oven or Karl Fischer procedure. For this distinction, read ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-vs-karl-fischer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen versus Karl Fischer selection guide</Link> before choosing the reference method.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Build representative pairs around process timing</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        First map the material path. Record whether the reference sample is taken immediately beside the sensor or after a chute, silo, mixer, cooler, dryer, transfer conveyor, or other unit operation. Then calculate the material residence time between the observed point and the sample point, including normal changes with line speed, bed depth, feed rate, and holdup. Match the laboratory result with the online average for the material interval that was actually sampled—not simply the display value visible when the sample reaches the laboratory.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Sample across the stream:</strong> take a safely designed set of increments that represents the cross-section and the online averaging window. A single scoop from the surface can miss depth, segregation, particle size, or wet pockets.</li>
        <li><strong>Preserve the condition:</strong> use the agreed container, promptly seal material that can gain or lose moisture, label the source and timestamps, and follow the reference method&apos;s preparation and hold-time requirements.</li>
        <li><strong>Capture the process context:</strong> log product or grade, supplier or feed source, particle size or fines where relevant, temperature, throughput, bed depth or load, sensor status, and operator interventions alongside every pair.</li>
        <li><strong>Sample the range you plan to use:</strong> include expected wet and dry states and normal material variation. Do not claim broad performance from a short, steady-state collection near one moisture level.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The handling plan is part of the measurement procedure. Eurachem&apos;s 2024 guidance on validation procedures that include sampling recommends extending validation beyond the analytical step to primary sampling and physical preparation. <SourceLink href="https://www.eurachem.org/index.php/publications/guides/vampis">Its guidance</SourceLink> supports evaluating the whole chain where sampling variability is material. For a heterogeneous bulk solid, take the sampling risk seriously before tightening a calibration equation.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Match the sensor technology to the material presentation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> is normally assessed where the material presents a stable, exposed surface and optical distance, coverage, dust, window condition, temperature, particle size, and surface state are controlled well enough for the intended trend. A <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture system</Link> can be evaluated where a defined bulk layer and its loading compensation better match the decision. Neither choice eliminates the need to prove that the installed measurement and reference sample represent the same material population.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        ASTM <SourceLink href="https://store.astm.org/standards/d6122">D6122</SourceLink> states that a multivariate model is applicable only to samples within the subset population used to construct it, and that applicability cannot be assumed. Although its scope is petroleum and fuel analyzers, the practical lesson transfers: monitor model outliers and new material states rather than silently extrapolating when grades, particle distribution, loading, or process conditions change. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">measurement-technology overview</Link> can help frame that site survey.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Commission in stages, then verify independently</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Confirm the physical installation:</strong> verify safe access, material presentation, stable acquisition, sensor cleanliness, and the process information required to interpret the signal.</li>
        <li><strong>Run a feasibility collection:</strong> build time-aligned pairs over realistic materials and operating states while holding the reference method and sampling procedure under control.</li>
        <li><strong>Develop the model and document limits:</strong> establish the approved range, relevant material states, averaging rule, comparison statistics, and model-outlier treatment. Keep calibration pairs distinct from any independent validation set.</li>
        <li><strong>Validate with new pairs:</strong> compare predictions against reference results from material not used to develop the model. ASTM E1655 identifies separate validation samples and statistical comparison to the reference method as the basis for testing model bias and agreement.</li>
        <li><strong>Define operating response and continuing checks:</strong> decide whether a deviation triggers resampling, a laboratory check, an inspection of material presentation, an operational adjustment, or model review. Do not move directly to closed-loop control without evidence that the response is safe for the process.</li>
      </ol>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Routine laboratory control still matters. A documented halogen method, including sample preparation and instrument checks, makes its reference data more defensible; it cannot remove sampling mismatch. See the <Link href="/blog/halogen-moisture-analyzer-routine-verification" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">risk-based halogen verification plan</Link> for that separate assurance layer.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Review changes before they become unexplained bias</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Reassess the pairing plan after any change that can alter the sampled material, its presentation to the sensor, or its reference result. Typical triggers include a new supplier or grade, particle-size or formulation change, new recycle or fines level, a conveyor or chute modification, a different sensor position or window, a revised laboratory method, service work, a shift in moisture range, or sustained outlier flags. FDA&apos;s 2021 NIR guidance applies to drug procedures, but it reinforces the general need to establish, validate, and document chemometric analytical procedures for their intended use rather than relying on a generic model claim. <SourceLink href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/development-and-submission-near-infrared-analytical-procedures">Read the scope</SourceLink> before applying its regulatory recommendations outside that setting.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The practical recommendation is simple: use a laboratory method to anchor a defined reference sample, and use the online instrument to reveal a defined moving process. Write the bridge between them before commissioning. For a selection and sampling-plan review, <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">request a system recommendation</Link> with the material, moisture range, current reference method, process diagram, proposed sensor point, and the operating decision the signal must support.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://store.astm.org/e1655-00.html">ASTM E1655-17(2024), Standard Practices for Infrared Multivariate Quantitative Analysis</SourceLink>. Current ASTM listing for calibration data collection, model validation, and application conditions for IR analysis.</li>
        <li><SourceLink href="https://store.astm.org/standards/d6122">ASTM D6122-25, Validation of Multivariate Online, At-Line, Field and Laboratory Spectrometer-Based Analyzer Systems</SourceLink>. Current practice on instrument performance, model applicability, outliers, and comparison with the primary test method; scope is petroleum and fuels.</li>
        <li><SourceLink href="https://www.eurachem.org/index.php/publications/guides/vampis">Eurachem/EUROLAB/CITAC/Nordtest/AMC, Validation of Measurement Procedures that Include Sampling (2024)</SourceLink>. Guidance on treating sampling and physical preparation as part of the measurement procedure.</li>
        <li><SourceLink href="https://www.fda.gov/media/71012/download">U.S. FDA, PAT — A Framework for Innovative Pharmaceutical Development, Manufacturing, and Quality Assurance</SourceLink>. Definitions of in-line, on-line, and at-line measurements and representative process-analysis principles; pharmaceutical context.</li>
        <li><SourceLink href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/development-and-submission-near-infrared-analytical-procedures">U.S. FDA, Development and Submission of Near Infrared Analytical Procedures (2021)</SourceLink>. Current FDA NIR analytical-procedure development, validation, and use guidance; pharmaceutical submission scope.</li>
      </ul>
    </>
  );
}

function HalogenEndpointSettingsArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">An endpoint is part of the method definition</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A halogen analyzer reports a loss-on-drying result at the point its heating programme ends. The endpoint therefore matters just as much as the sample mass, pan loading, temperature, and heating profile. ASTM <SourceLink href="https://store.astm.org/e1868-09.html">E1868</SourceLink> describes thermogravimetric loss on drying as mass driven off under specified temperature and time conditions; it does not identify that lost mass as water. An earlier automatic stop can leave continued mass loss unobserved, while a longer exposure can include slow release of volatile components or thermal change. Neither direction is universally correct. The appropriate endpoint is the one that gives a controlled, fit-for-purpose result for the actual material and stated decision.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Keep the result name honest. A suitable <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">AL-1201 halogen moisture analyzer</Link> method can support rapid laboratory loss-on-drying checks, but its automatic, timed, and manual end-point modes do not make a result water-specific or interchangeable with an oven or Karl Fischer method. If a specification names a procedure or a fixed exposure, that requirement takes precedence over an instrument&apos;s default setting.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Compare the three endpoint choices against the decision</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Endpoint</th><th className="px-4 py-3 font-semibold">What ends the test</th><th className="px-4 py-3 font-semibold">Where it can fit</th><th className="px-4 py-3 font-semibold">Control needed</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Automatic stability</th><td className="border-t border-border px-4 py-4">A configured rate-of-mass-loss condition is met over an instrument-defined observation interval.</td><td className="border-t border-border px-4 py-4">Routine samples that reach a stable, repeatable plateau and have been evaluated against the intended comparator or decision rule.</td><td className="border-t border-border px-4 py-4">Document the actual threshold, interval, starting mass range, heating programme, temperature, and evidence supporting the choice.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Timed</th><td className="border-t border-border px-4 py-4">A fixed duration expires.</td><td className="border-t border-border px-4 py-4">Methods that prescribe a defined thermal exposure, or materials that do not form a meaningful stable endpoint under the approved conditions.</td><td className="border-t border-border px-4 py-4">Show that the specified time, temperature, sample presentation, and reporting basis are fit for the material and decision.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Manual</th><td className="border-t border-border px-4 py-4">The analyst stops heating.</td><td className="border-t border-border px-4 py-4">Observed development trials or narrowly controlled exceptions where the stop observation itself is defined.</td><td className="border-t border-border px-4 py-4">A clear operator instruction, recorded stop time and reason, plus evidence that operator judgment does not create unacceptable variation.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        In automatic mode, different analyzers express stability differently. For example, METTLER TOLEDO documents a switch-off criterion based on mean weight loss per unit time, with preset or freely defined settings. <SourceLink href="https://www.mt.com/mt_ext_files/Editorial/Generic/1/HB_43_2003_0x000010083f7a7bd74000931d_files/HB43-BA-e-11780531A.pdf">Its operating instructions</SourceLink> are useful for understanding that mechanism, not for copying a number into another instrument. Read the installed analyzer&apos;s manual and record its exact condition rather than using terms such as “standard auto” without a threshold and interval.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Test candidate settings as a small method study</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:font-semibold marker:text-accent">
        <li><strong>Write the decision first:</strong> state whether the result controls an incoming lot, a process adjustment, release support, or an online-reference pair. Include the accepted property, basis, comparator method if any, reporting range, and consequence of a borderline result.</li>
        <li><strong>Lock the sample path:</strong> use representative material, a defined container and hold time, a controlled reduction or homogenization step, and independently prepared portions. See ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-sample-preparation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sample-preparation guide</Link>; a curve can be stable even when the pan does not represent the lot.</li>
        <li><strong>Hold the other conditions fixed:</strong> choose a practical sample-mass range, pan, layer thickness, heating programme, and temperature. Then test candidate automatic thresholds or times across low, typical, and high material states rather than optimizing on one convenient portion.</li>
        <li><strong>Record more than the final percentage:</strong> retain the drying curve, end time, mass loss, visual changes, smoke, spattering, crusting, odour, sample mass, analyst, and condition of the material. A later result cannot explain a distorted curve by itself.</li>
        <li><strong>Compare against the defined need:</strong> assess replicate spread, comparator agreement where relevant, and whether the time saved changes the decision risk. Do not choose the shortest setting solely because its average happens to match one reference result.</li>
      </ol>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The broader validation principle is to demonstrate suitability under the intended operating environment. FDA&apos;s <SourceLink href="https://www.fda.gov/media/161201/download">Q2(R2) guidance</SourceLink>, written for pharmaceutical analytical procedures, says robustness testing should show reliability under deliberate variations in analytical-procedure parameters and considers the stability of sample preparations where appropriate. Its regulatory scope is not a universal laboratory rule, but the planning logic applies: test credible variation before routine use rather than changing the stop rule after each unexpected result.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recognize endpoint problems before releasing the method</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>The curve stops early but later portions keep losing mass:</strong> investigate whether the stability condition is too permissive, the layer is too thick, or the sample mass is outside the evaluated range.</li>
        <li><strong>Longer heating shifts results upward or creates discoloration, smoke, or a changed residue:</strong> investigate decomposition, volatile material, or an unsuitable temperature/profile. Do not assume the longest dry time is the truest result.</li>
        <li><strong>Timed results are stable only for one grade or moisture level:</strong> test the meaningful material range; a fixed exposure may be valid only within documented boundaries.</li>
        <li><strong>Manual stopping differs by analyst or shift:</strong> convert the observation into a measurable procedure where possible, or limit the method to development until precision is demonstrated.</li>
        <li><strong>One endpoint matches a comparator but replicates are wide:</strong> examine sampling, sample preparation, weighing, temperature, and the comparator itself before treating the endpoint as the sole cause.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Eurachem&apos;s 2025 guidance lists repeatability, intermediate precision, trueness, working range, and ruggedness among the performance characteristics to select according to the analytical application, and notes that sampling and subsampling can be part of the measurement procedure. <SourceLink href="https://eurachem.org/images/stories/leaflets/mv/mvintro_2nd_ed/Eurachem_MV_leaflet_EN_2nd_edn_2025.pdf">Use that fitness-for-purpose approach</SourceLink> instead of imposing a universal endpoint rule or universal precision percentage.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Release a controlled setting—and re-evaluate it when the material changes</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The issued method should name the material scope and exclusions; sampling and preparation rule; pan and mass range; heating programme and temperature; endpoint type and actual parameter; reporting basis; expected test-time window; repeat and investigation rules; reference comparison, if required; and change-control triggers. Change or re-evaluate the method when supplier, formulation, particle size, moisture range, volatile content, sample presentation, analyzer, or the specified comparator changes. Routine analyzer checks are necessary, but they do not prove that an old endpoint remains valid for a new material state; maintain the separate <Link href="/blog/halogen-moisture-analyzer-routine-verification" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">risk-based verification plan</Link> as well.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Start with the endpoint named by the approved method or specification. If the laboratory is developing a rapid loss-on-drying procedure, evaluate automatic stability, timed, or manual stopping alongside the complete sample and heating method; select the setting that supports the intended decision with documented evidence, not a factory default. For an ALZRO halogen-testing project or a laboratory reference method that will support online data, <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">request a sample and method evaluation</Link> with the material, current procedure, expected range, and decision limit.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://store.astm.org/e1868-09.html">ASTM E1868, Standard Test Method for Loss-On-Drying by Thermogravimetry</SourceLink>. Published scope for loss on drying as mass driven off under stated conditions.</li>
        <li><SourceLink href="https://www.mt.com/mt_ext_files/Editorial/Generic/1/HB_43_2003_0x000010083f7a7bd74000931d_files/HB43-BA-e-11780531A.pdf">METTLER TOLEDO HB43 Operating Instructions</SourceLink>. Manufacturer description of a rate-of-mass-loss switch-off criterion; instrument-specific implementation.</li>
        <li><SourceLink href="https://www.fda.gov/media/161201/download">U.S. FDA / ICH Q2(R2), Validation of Analytical Procedures</SourceLink>. Intended-use and robustness principles; pharmaceutical regulatory context.</li>
        <li><SourceLink href="https://www.eurachem.org/index.php/working-groups/3-publications/guides/144-gdmv2014">Eurachem, The Fitness for Purpose of Analytical Methods (3rd ed., 2025)</SourceLink>. Method-validation performance characteristics and sampling context.</li>
        <li><SourceLink href="https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-d1-terminology">NIST TN 1297, Appendix D1: Terminology</SourceLink>. Definitions and conditions for repeatability and reproducibility.</li>
      </ul>
    </>
  );
}

function HalogenSafetyVolatileSamplesArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">A heated loss-on-drying test begins with a suitability decision</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A halogen moisture analyzer combines a balance with a high-temperature heating source; it is not automatically suitable for every material called a powder, liquid, paste, or “moist sample.” Before a test, identify the actual material and formulation, review the current safety data sheet (SDS), check the analyzer&apos;s instructions and intended environment, and determine what heating can release or create. The question is not only whether water will evaporate. A sample can contain flammable solvent, generate flammable vapor, release toxic or corrosive gas, decompose, react, or form combustible dust. ASTM <SourceLink href="https://store.astm.org/e1868-09.html">E1868&apos;s published scope</SourceLink> is a useful measurement reminder: thermal loss on drying determines mass lost under stated conditions, not the identity of that loss.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Stop the proposed bench test and obtain competent EHS, process-safety, and method-owner review whenever the hazard is unclear or the SDS, instrument manual, or site procedure does not support it. This is not a conservative formality. A lower programmed temperature, a small sample, or a fume hood cannot convert an ordinary laboratory analyzer into equipment approved for a classified hazardous location. If the material is suitable, a controlled <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen moisture analyzer</Link> method still reports loss on drying under documented conditions; it does not establish water specificity or make a hazardous sample low-risk by default.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Classify the sample risk before choosing the test</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Potential condition</th><th className="px-4 py-3 font-semibold">Why heating changes the decision</th><th className="px-4 py-3 font-semibold">Required next step</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Flammable or explosive material, solvent, vapor, or gas</th><td className="border-t border-border px-4 py-4">Heating can raise vapor generation and introduce an ignition source; mixture behavior depends on the actual composition, concentration, temperature, and enclosure.</td><td className="border-t border-border px-4 py-4">Do not improvise a trial. Follow the analyzer instructions and site chemical-hygiene process; obtain a documented risk assessment that determines whether another method or approved equipment is required.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Combustible powder or a dust-generating sample</th><td className="border-t border-border px-4 py-4">Fine dust, ignition sources, oxygen, dispersion, and confinement can create a deflagration hazard; a material&apos;s behavior can change with particle size, moisture, and contamination.</td><td className="border-t border-border px-4 py-4">Review SDS information and site dust-hazard data with the responsible safety team. Do not infer safety from the bulk material name or from a past routine test.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Toxic, corrosive, or sensitizing components</th><td className="border-t border-border px-4 py-4">Drying can release harmful gas or vapor and leave hazardous residues on the chamber, pan, or surrounding surfaces.</td><td className="border-t border-border px-4 py-4">Use only the containment, ventilation, PPE, decontamination, waste, and monitoring controls established by the safety review and instrument maker; otherwise select another procedure.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Thermally unstable, reactive, or unknown formulation</th><td className="border-t border-border px-4 py-4">The method can drive decomposition or reaction products into the reported mass loss while introducing an uncontrolled safety and result-quality risk.</td><td className="border-t border-border px-4 py-4">Do not use exploratory heating as a safety screen. Obtain formulation, compatibility, and thermal-behavior information from a qualified source before defining an approved method.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        OSHA&apos;s laboratory standard treats flammable, explosive, self-reactive, pyrophoric, oxidizing, and combustible-dust hazards as physical hazards and requires a chemical-hygiene approach for laboratory use of hazardous chemicals. <SourceLink href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1450">Read the laboratory-standard scope</SourceLink> in the context of applicable local law and site procedures. It is not a substitute for the material supplier&apos;s SDS or a process-safety assessment, but it makes clear why an instrument method cannot be separated from hazard information and laboratory controls.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Use the SDS and instrument instructions as inputs, not as a box-ticking exercise</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:font-semibold marker:text-accent">
        <li><strong>Confirm identity and condition:</strong> record the product name, grade, lot, additives, solvent content, particle-size form, and anticipated moisture range. “Same material” can be unsafe shorthand when a supplier, formulation, or process condition has changed.</li>
        <li><strong>Review current hazard information:</strong> use the current SDS and any available thermal-stability, dust-explosibility, or compatibility information. Escalate missing, contradictory, or non-representative information instead of assuming an old method remains valid.</li>
        <li><strong>Check the exact analyzer manual:</strong> instrument-specific warnings, permitted environment, ventilation constraints, temperature capability, cleaning instructions, and service limits control. Do not generalize a competitor&apos;s warning, accessory, or published example to an ALZRO installation.</li>
        <li><strong>Evaluate the complete exposure path:</strong> consider sampling, pan loading, heating, released vapor or dust, removal, cleaning, waste, spill response, and nearby combustible materials—not only the result on the display.</li>
        <li><strong>Authorize or reject the method in writing:</strong> retain the hazard review, controls, responsibilities, operating conditions, stop criteria, incident response, and change triggers with the controlled test method.</li>
      </ol>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Manufacturer warnings are useful examples of the kind of information that must be assessed, not a transfer-ready procedure. METTLER TOLEDO&apos;s HX204 instructions identify flammable or explosive substances, solvent-containing material, and samples that evolve flammable gases or vapors as cases requiring careful risk analysis; its safety text also distinguishes toxic or caustic samples that may need a fume cupboard. <SourceLink href="https://www.mt.com/dam/product_organizations/laboratory_weighing/moisture/products/firefox/documentation/en/30019565_HX204_OperatingInstructions_EN.pdf">The operating instructions</SourceLink> apply to that instrument, not to every analyzer or laboratory. The responsible owner must follow the manual and risk controls for the actual equipment in use.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Do not confuse a result-development study with a safety qualification</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Method development normally evaluates sample preparation, mass, heating programme, temperature, endpoint, repeatability, and comparison with the required reference. Those studies address whether the result supports a decision; they do not prove that a material is safe to heat in the instrument. A method that matches an oven or reference result on several samples may still be unsuitable if it creates hazardous vapor, residue, dust dispersion, or thermal decomposition under a changed condition. Keep the two questions separate in the protocol: <em>may this material be safely tested here?</em> and <em>does this defined procedure provide a fit-for-purpose result?</em>
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        OSHA&apos;s combustible-dust guidance notes that hazard evaluation depends on material-specific characteristics such as particle size, moisture, minimum ignition energy, and minimum explosible concentration where known. <SourceLink href="https://www.osha.gov/publications/3371combustible-dust">Its hazard-communication guidance</SourceLink> also explains that a dust explosion requires more than fuel and heat, including dispersion and confinement. That is a reason to involve qualified site experts—not a checklist that authorizes a heated bench test when one condition seems absent.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Build a controlled approval and change process</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Before release</th><th className="px-4 py-3 font-semibold">During routine use</th><th className="px-4 py-3 font-semibold">Trigger a new review</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><td className="border-t border-border px-4 py-4">Approved method, current SDS, analyzer-specific instruction review, accountable EHS/method owner, defined controls, and documented emergency or deviation path.</td><td className="border-t border-border px-4 py-4">Use the released method only; keep equipment status, chamber condition, ventilation and housekeeping controls, training, records, and abnormal observations under the laboratory quality system.</td><td className="border-t border-border px-4 py-4">Supplier or grade change, altered formulation, new solvent or additive, particle-size change, different moisture range, new heating condition, changed installation, incident, unusual odor/smoke/residue, or revised SDS.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a general risk-assessment structure, METTLER TOLEDO&apos;s <SourceLink href="https://www.mt.com/sg/en/home/library/guides/laboratory-weighing/risk-analysis-guideline-for-moisture-analysis.html">moisture-analysis risk guideline</SourceLink> highlights review of sample information, sample size, behavior under heat, expert evaluation, and documentation. Use it as a supplier example only. The approved controls must come from the material&apos;s hazards, the actual analyzer&apos;s instructions, the facility&apos;s assessment, and applicable regulations.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Treat an unknown, volatile, flammable, reactive, toxic, or combustible-dust sample as a stop-and-review condition—not as a candidate for a quick temperature trial. First establish the material hazard, analyzer suitability, environment, and controls through the responsible safety and method owners. Then, and only then, develop a loss-on-drying method with controlled sampling, temperature, endpoint, and reporting basis. For routine non-hazardous sample-based quality control or a laboratory reference method that supports online data, see ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-method-development-validation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen method-development workflow</Link>. For a material and method-selection discussion, <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">request a sample and method evaluation</Link> with the SDS, current procedure, material form, and intended quality decision.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://store.astm.org/e1868-09.html">ASTM E1868, Standard Test Method for Loss-On-Drying by Thermogravimetry</SourceLink>. Published scope for thermal loss on drying as mass loss under stated temperature and time conditions, without identifying the mass lost.</li>
        <li><SourceLink href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1450">U.S. OSHA, 29 CFR 1910.1450, Occupational Exposure to Hazardous Chemicals in Laboratories</SourceLink>. Chemical-hygiene and physical-hazard context for laboratory hazardous-chemical use.</li>
        <li><SourceLink href="https://www.osha.gov/publications/3371combustible-dust">U.S. OSHA, Hazard Communication Guidance for Combustible Dusts</SourceLink>. Material-specific dust-hazard characteristics and the conditions associated with dust explosions.</li>
        <li><SourceLink href="https://www.mt.com/dam/product_organizations/laboratory_weighing/moisture/products/firefox/documentation/en/30019565_HX204_OperatingInstructions_EN.pdf">METTLER TOLEDO HX204 Operating Instructions</SourceLink>. Instrument-specific warnings for flammable, explosive, solvent-containing, toxic, and caustic samples; cited as a manufacturer example, not as ALZRO instructions.</li>
        <li><SourceLink href="https://www.mt.com/sg/en/home/library/guides/laboratory-weighing/risk-analysis-guideline-for-moisture-analysis.html">METTLER TOLEDO, Risk Analysis Guideline for Moisture Analysis</SourceLink>. Supplier framework for sample information, heat behavior, expert review, and documentation; not a substitute for the applicable safety program.</li>
      </ul>
    </>
  );
}

function HalogenMethodDevelopmentArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Start by defining the result—not by copying a temperature</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A halogen analyzer method is a controlled loss-on-drying procedure, not a universal water meter. ASTM E1868 describes thermogravimetric loss on drying as the mass driven off under specified temperature and time conditions, and explicitly notes that the method identifies mass loss rather than its chemical identity. <SourceLink href="https://store.astm.org/e1868-09.html">Its published scope</SourceLink> is a useful reminder that water, residual solvent, other volatile compounds, decomposition products, or reaction products can affect a result. Before testing, specify the material and lot state, reporting basis, intended decision, required turnaround, and the approved comparator method, if one exists.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For an incoming-material or in-process decision, the comparator may be a customer-approved oven method. For a low-water or solvent-sensitive material, it may be Karl Fischer or another material-specific procedure. The <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">AL-1201 halogen moisture analyzer</Link> can provide a rapid loss-on-drying result when the sample and method are suitable; it does not make two different reference methods equivalent. Record the result as, for example, “loss on drying at [conditions]” until the reporting claim is justified.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Build the method around the actual quality decision</h2>
      <div className="mb-6 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[700px] border-collapse bg-white text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3">Decision</th><th className="px-4 py-3">Method evidence to define</th><th className="px-4 py-3">Common risk</th></tr>
          </thead>
          <tbody>
            <tr className="bg-white"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Incoming acceptance</th><td className="border-t border-border px-4 py-3 text-muted">Supplier material, specification basis, sample plan, acceptance limit, retained-sample rule</td><td className="border-t border-border px-4 py-3 text-muted">The small test portion does not represent a variable lot.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Process check</th><td className="border-t border-border px-4 py-3 text-muted">Exact sample point, time, container, maximum hold time, action after an excursion</td><td className="border-t border-border px-4 py-3 text-muted">The result arrives after the process state has changed.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Online-model verification</th><td className="border-t border-border px-4 py-3 text-muted">Time-aligned paired samples, process delay, comparator method, review rule</td><td className="border-t border-border px-4 py-3 text-muted">The laboratory sample is from another material interval.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Treat sampling and preparation as part of the method. Eurachem&apos;s 2024 guidance on validation procedures that include sampling explains that validation should extend beyond the analytical procedure to primary sampling and physical preparation. <SourceLink href="https://www.eurachem.org/index.php/publications/guides/vampis">The guide</SourceLink> recommends considering the whole measurement process through its uncertainty and performance characteristics. For hygroscopic powders, warm material, segregating granules, or a wet-and-dry blend, define who samples, where, how much is combined, how it is mixed or reduced, how quickly it reaches the pan, and how the remainder is protected from moisture gain or loss.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Screen sample preparation, temperature, and end point together</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Use a structured trial rather than changing one setting after an unexpected result. Hold the sample source and preparation rule steady, then evaluate practical combinations of sample mass, evenness of the layer, heating program, temperature, and stop criterion. Record the drying curve, result, test time, visual condition, odor or smoke, spattering, crust formation, and repeat results. A faster condition is not automatically better if it scorches, foams, forms a dry surface over a wet core, or produces a result that no longer agrees with the specified comparator.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The operating window needs to match the material. The manufacturer guidance for halogen method development identifies sample preparation, drying temperature, and switch-off criterion as method parameters and uses a reference moisture value to verify candidate settings. <SourceLink href="https://www.mt.com/gb/en/home/products/Laboratory_Weighing_Solutions/moisture-analyzers/moisture-method-development.html">That workflow</SourceLink> is useful for screening; it is not a substitute for the customer&apos;s approved specification, safety assessment, or a validation plan. Do not test flammable, reactive, strongly volatile, or otherwise hazardous samples in a halogen analyzer until the responsible laboratory has assessed the method and equipment suitability.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Verify performance across the range you actually report</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Set acceptance criteria before reviewing the trial data. ICH Q2(R2), which is written for regulated pharmaceutical analytical procedures, describes the broader validation principle clearly: a reportable range is supported by suitable precision and accuracy, and validation demonstrates fitness for the intended purpose. <SourceLink href="https://database.ich.org/sites/default/files/ICH_Q2%28R2%29_Guideline_2023_1130.pdf">The guideline</SourceLink> should be applied only where its regulatory scope fits, but its planning logic is useful elsewhere. Test the moisture range and material states that create real decisions—not only clean, nominal samples near the middle of the specification.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Repeatability:</strong> test separate prepared portions of a homogeneous material under the same documented conditions; record the spread, not only an average.</li>
        <li><strong>Intermediate conditions:</strong> where relevant, examine reasonable changes such as analyst, day, instrument, sample lot, or normal laboratory environment.</li>
        <li><strong>Comparator agreement:</strong> compare with the approved oven, Karl Fischer, or other reference only across the intended range and material variants. Document any bias instead of quietly changing the result label.</li>
        <li><strong>Robustness:</strong> deliberately test credible small variations in mass, layer preparation, temperature, or end point to identify settings that are too fragile for routine work.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A passing instrument check does not validate the material method by itself. ASTM&apos;s current thermogravimetry guidance includes separate standards for mass-scale and temperature calibration; ASTM E1582 notes that sample size, packing, pan geometry, furnace design, and temperature-sensor characteristics can all contribute to temperature differences. <SourceLink href="https://store.astm.org/standards/e1582">Its scope and significance section</SourceLink> supports documenting both instrument verification and the final sample configuration used in the method.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Turn the trial into a controlled laboratory procedure</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Issue a controlled method sheet before relying on the value for release, supplier comparison, or online calibration. Include the material and exclusions; sample container and hold time; sample mass range; pan and spreading instructions; heating program, temperature, and endpoint; calculation and reporting basis; instrument mass and temperature check records; system-suitability or control-sample rule; repeat or investigation criteria; and change-control requirements. NIST emphasizes that traceability belongs to a measurement result, not to an instrument alone, and requires a documented measurement process and calibration chain. <SourceLink href="https://www.nist.gov/metrology/metrological-traceability">Its traceability guidance</SourceLink> is a useful guardrail against calling a result “traceable” merely because an analyzer was calibrated.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        When this method will support an online model, add a paired-sampling protocol: collect from the same process stream, record timestamps and transport delay, seal or test promptly, and define when a difference triggers investigation. The laboratory result validates the defined sample; the online system observes a moving process. See ALZRO&apos;s <Link href="/resources/online-vs-halogen-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online-versus-halogen selection guide</Link> for the different roles. For a new method or a connected online project, request a <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sample and method evaluation</Link> with the material, moisture range, current comparator, and intended quality decision.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://store.astm.org/e1868-09.html">ASTM E1868, Standard Test Method for Loss-On-Drying by Thermogravimetry</SourceLink>. Published scope explains that the method measures mass loss under stated conditions, not the identity of the lost material.</li>
        <li><SourceLink href="https://www.eurachem.org/index.php/publications/guides/vampis">Eurachem/EUROLAB/CITAC/Nordtest/AMC, Validation of Measurement Procedures that Include Sampling (2024)</SourceLink>. Sampling and physical preparation as part of validation of the whole measurement procedure.</li>
        <li><SourceLink href="https://database.ich.org/sites/default/files/ICH_Q2%28R2%29_Guideline_2023_1130.pdf">ICH Q2(R2), Validation of Analytical Procedures</SourceLink>. Intended-purpose, precision, accuracy, and reportable-range validation principles; regulatory scope is primarily pharmaceutical.</li>
        <li><SourceLink href="https://store.astm.org/standards/e1582">ASTM E1582-25, Temperature Calibration of Thermogravimetric Analyzers</SourceLink>. Temperature-calibration context and influences from sample and apparatus geometry.</li>
        <li><SourceLink href="https://www.nist.gov/metrology/metrological-traceability">NIST, Metrological Traceability: Frequently Asked Questions and NIST Policy</SourceLink>. Traceability applies to documented measurement results, not to an instrument by itself.</li>
        <li><SourceLink href="https://www.mt.com/gb/en/home/products/Laboratory_Weighing_Solutions/moisture-analyzers/moisture-method-development.html">METTLER TOLEDO, Moisture Method Development</SourceLink>. Manufacturer guidance on method parameters and use of reference values; not a standard method.</li>
      </ul>
    </>
  );
}

function WoodPelletMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Start with the finished-pellet specification, not a generic dryer number</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Wood pellets are a densified fuel, not simply dried wood chips. Natural Resources Canada describes them as fuel made from compressed wood shavings, bark, sawdust, and chips, and its ISO 17225-2-based bulletin says all of the graded wood-pellet classes it summarizes have moisture content below 10%. <SourceLink href="https://natural-resources.canada.ca/sites/www.nrcan.gc.ca/files/files/NRCAN_BB_no4_e.pdf">The bulletin</SourceLink> also pairs that requirement with calorific value, ash, bulk density, and durability. That is the practical engineering point: moisture is one component of a finished-pellet specification, so the product target must come from the applicable grade, buyer agreement, raw material, and production validation—not from a copied alarm limit.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Put the reporting basis beside every value. The standard context above reports moisture on a wet basis: water mass divided by total sample mass. For example, a 1,000 kg pellet sample at 8% wet-basis moisture contains 80 kg water and 920 kg dry solids; the same water amount is 8.7% on a dry basis. The difference is modest at low moisture but still large enough to create a false comparison between a production trend, a certificate, and a laboratory result if the basis is not explicit.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: dryer exit, cooler exit, and shipped pellets are different process states</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A pellet can lose moisture during cooling and then gain it again if it is exposed to humid air during transfer or storage. Pellet temperature, airflow, residence time, pellet diameter, species mix, fines, bulk density, surface condition, conveyor loading, and packaging delay can all change what an instrument or grab sample represents. A dryer-outlet reading is valuable for thermal control, but it cannot by itself prove the moisture condition that reaches the bagging line. Conversely, a final packaging check may be too late to distinguish an upstream drying change from post-cooling pickup.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Storage is part of the moisture-control problem. The Wood Pellet Association of Canada reports that pellet self-heating is influenced by silo size and humidity and notes that dry pellets adsorb more moisture than moist pellets. <SourceLink href="https://pellet.org/news/managing-silo-size-and-humidity-key-to-controlling-self-heating-in-pellets/">Its storage guidance</SourceLink> is not a substitute for a site&apos;s dust, fire, and process-safety review, but it reinforces the need to trend humidity exposure and temperature alongside moisture after the cooler.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Where an online signal can support the process</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Dryer discharge:</strong> use a representative stream to see whether feed moisture, dryer heat, airflow, or residence time is moving the drying result. This is the earliest point for a corrective action, but the material may still be hot.</li>
        <li><strong>After cooler and screening:</strong> use this point to trend saleable pellets after a major change in temperature and after fines removal. It is often a stronger location for comparing product condition with the laboratory reference result.</li>
        <li><strong>Before bagging, bulk loading, or a finished-goods silo:</strong> use a protected, well-presented transfer to verify the moisture condition entering distribution and to investigate post-cooling pickup.</li>
        <li><strong>Storage reclaim:</strong> where long storage or humid-air exposure is material, use a separate verification point to distinguish stock-condition changes from dryer performance.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Select one point for one decision. A plant may need a fast dryer-control trend and a later product-verification trend; those do not need to share the same alarm or response logic. Record the expected transport time from sensor to control action, then align the online history with dryer temperature, cooling air, throughput, pellet temperature, bagging delay, and ambient humidity. This provides evidence for root-cause investigation rather than a standalone percentage with no process context.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a consistently spread, exposed pellet layer on a conveyor, a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can be evaluated for rapid moisture trending. A USDA Agricultural Research Service publication on NIR measurement of wood pellets used samples conditioned from 0.63% to 14.16% wet-basis moisture and verified them with a standard oven method; its best reported model had R² of 0.95. <SourceLink href="https://www.ars.usda.gov/research/publications/publication/?seqNo115=319167">That validation work</SourceLink> supports NIR as a credible measurement approach, but its result belongs to the tested pellets, spectra, and reference method. A production installation still needs its own calibration across the actual species, bark content, pellet geometry, temperature, fines level, and presentation.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the decision depends on average moisture through a deep or changing pellet bed on a belt or chute, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer arrangement and load compensation are worth reviewing when bed depth, belt coverage, or mass flow changes enough that an exposed-surface signal would not be representative. The choice is determined by the material presentation and decision needed, not by a generic claim that one technique is always more accurate. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">moisture-measurement technology overview</Link> explains the difference between an optical surface measurement and a bulk through-layer approach.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and installation: preserve the link to the reference test</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Define the laboratory comparator before fitting an online model. ASTM E871-24 covers moisture analysis of particulate wood fuels, while the approved plant method should specify sample collection, sealed handling, preparation, oven conditions, reporting basis, and calculation. <SourceLink href="https://store.astm.org/standards/e871">The ASTM standard listing</SourceLink> is a useful starting point for the reference-method discussion. Collect time-stamped samples from the same moving stream seen by the sensor; a sample from a hopper several minutes later, after cooling or humidity exposure, is not necessarily a valid calibration pair.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Survey the material presentation:</strong> document pellet diameter and length, fines fraction, belt width, layer-depth range, coverage, speed, segregation, vibration, dust, steam, and metal clearances.</li>
        <li><strong>Include real product variation:</strong> calibrate and verify across expected wood species, raw-material sources, bark fraction, pellet temperature, moisture range, throughput, and packaging or storage conditions.</li>
        <li><strong>Protect the measuring environment:</strong> for NIR, establish a clean optical path and practical window-maintenance routine; for microwave, review through-layer geometry, belt or chute construction, loading compensation, and safe access.</li>
        <li><strong>Commission in stages:</strong> first prove trend direction and repeatability against the agreed laboratory result; then add averaging, alarm limits, and named operator responses; consider closed-loop dryer control only after normal variation is represented reliably.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to verify on site</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Continuous moisture data gives operators earlier visibility of a wet feed change, dryer-load shift, cooler change, or storage exposure. That can focus laboratory checks on true excursions, support earlier dryer adjustments, and reduce the temptation to run with an unnecessarily wide drying margin. It does not by itself establish a fixed energy saving, durability improvement, or storage-life result. Measure the site&apos;s own thermal energy, throughput, product moisture, bulk density, fines, durability, complaints, and rework before and after commissioning.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Wood-pellet producers also need to manage upstream fiber condition. For processes that receive or condition wood material before pelletizing, ALZRO&apos;s <Link href="/industries/wood-fiber-board-materials" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">wood fiber and board-materials application page</Link> provides related bulk-material measurement context. The strongest project definition names the pellet grade, product specification, normal moisture range and basis, control point, expected action, reference test, and sample plan before a sensor is selected.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://natural-resources.canada.ca/sites/www.nrcan.gc.ca/files/files/NRCAN_BB_no4_e.pdf">Natural Resources Canada, Solid Biofuels Bulletin Series #4: Graded Wood Pellets</SourceLink>. ISO 17225-2-based Canadian quality context, including moisture below 10% for the grades summarized, calorific value, and bulk-density information.</li>
        <li><SourceLink href="https://www.ars.usda.gov/research/publications/publication/?seqNo115=319167">Sundaram et al. (2015), USDA Agricultural Research Service: Application of NIR Reflectance Spectroscopy on Rapid Determination of Moisture Content of Wood Pellets</SourceLink>. Oven-verified NIR calibration and validation across 0.63% to 14.16% wet-basis moisture for the tested pellets.</li>
        <li><SourceLink href="https://store.astm.org/standards/e871">ASTM E871-24, Standard Test Method for Moisture Analysis of Particulate Wood Fuels</SourceLink>. Reference-method framework for a laboratory comparator.</li>
        <li><SourceLink href="https://pellet.org/news/managing-silo-size-and-humidity-key-to-controlling-self-heating-in-pellets/">Wood Pellet Association of Canada, Managing Silo Size and Humidity Key to Controlling Self-heating in Pellets</SourceLink>. Storage-humidity and silo-management context for wood pellets.</li>
      </ul>
    </>
  );
}

function GranularUreaMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why granular urea needs a moisture-control point after solids formation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Solid fertilizer-grade urea is supplied as granular, prilled, or pastilled material. <SourceLink href="https://www.iso.org/standard/63123.html">ISO 18642:2016</SourceLink>, confirmed in 2022, covers requirements for solid fertilizer-grade urea including sampling, test-sample preparation, marking, transport, and storage. That scope is a useful reminder that an acceptable product condition is not defined by one instrument reading alone: the sample basis, material temperature, package condition, and point in the process all matter.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        In a typical granulation route, urea solids are formed around seed granules, then cooled, screened, and either recycled or sent forward as product. The <SourceLink href="https://www.epa.gov/sites/default/files/2020-09/documents/final_background_document_for_urea_section_8.2.pdf">U.S. EPA&apos;s urea background document</SourceLink> notes that cooling may occur during formation and that auxiliary cooling is used in some granulation and agricultural-prill operations. This makes the cooler discharge and the first protected transfer especially useful places to distinguish a drying or cooling change from moisture picked up later in storage or loading.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: an average value can conceal granule-level and humidity effects</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Urea is hygroscopic, but that does not mean every site should use the same moisture alarm. A 2024 peer-reviewed paper summarises a reported critical-relative-humidity range for urea from 82% at 10°C to 73% at 35°C; critical relative humidity is the condition at which a material begins to take up water from air. <SourceLink href="https://acsess.onlinelibrary.wiley.com/doi/full/10.1002/saj2.20778">The paper</SourceLink> uses those values to contrast solid urea with much more hygroscopic urea-ammonium-nitrate solution. Temperature, air exposure, coating, granule condition, packaging, and storage time still determine what that risk means at an individual plant.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The reported bulk result also may not describe every part of a prill or granule. In a Journal of the Science of Food and Agriculture study, Karl Fischer measurements and a grain model indicated that the moisture at the centre of tested urea prills was four times the average moisture content. The authors related caking to the moisture and contact area at flattened or damaged-granule interfaces. <SourceLink href="https://scijournals.onlinelibrary.wiley.com/doi/abs/10.1002/jsfa.2933">That study</SourceLink> does not provide a universal release specification, but it explains why temperature, granule damage, pressure, and local humidity should be considered alongside an online bulk trend.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Process impact: protect flowability, screening, and bagging decisions</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Moisture is only one contributor to caking. The International Fertilizer Development Center (IFDC) describes fertilizer-quality tests for critical relative humidity, moisture absorption, flowability, caking tendency, granule strength, abrasion, and conditioner adherence. <SourceLink href="https://hub.ifdc.org/handle/20.500.14297/1712">Its physical-properties manual</SourceLink> is useful process context because it treats these properties as connected rather than assuming that a moisture number alone predicts warehouse behavior.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For operations, the practical question is whether the measurement is early enough to change an action: adjust cooling or airflow, investigate a wet recycle stream, check a coating application, redirect a suspect lot, or protect a bagging and storage decision. A value measured only after a long, humid transfer may be useful for verification, but it cannot isolate whether the material left the cooler wet or picked up water afterwards. Track the online trend with product temperature, cooler-air conditions, recycle ratio, coating status, and laboratory verification before assigning a root cause.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a stable, exposed layer of granules on a conveyor after cooling, a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can be evaluated for fast surface-trend measurement. It needs repeatable bed coverage, a controlled stand-off distance, limited steam and dust interference, and a clean optical window. Establish the calibration with the actual grade, coating, particle-size range, temperature, and moisture conditions rather than assuming that one model applies to every urea product.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the decision depends on the average moisture through a deep or changing layer on a belt or chute, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer measurement can be the more appropriate engineering option when a surface trend would not represent the bulk stream. Bed-depth variation, loading compensation, metal clearance, product temperature, and safe access for maintenance must all be reviewed at the proposed point. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online moisture-measurement technology overview</Link> explains why material presentation should guide this selection.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation points that make the data actionable</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Cooler discharge:</strong> use this point to see the condition delivered by solids formation and cooling, before storage humidity can obscure the source of a change.</li>
        <li><strong>After screening and product conditioning:</strong> use this point to trend saleable-size material and check whether recycle, fines handling, or coating coincides with a shift.</li>
        <li><strong>Immediately before bagging or bulk loading:</strong> use a representative, protected transfer for shipment-condition trending and targeted release sampling.</li>
        <li><strong>Warehouse reclaim:</strong> use a separate verification point when storage exposure is a known risk; it complements, rather than replaces, dryer or cooler control.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        During the site survey, document belt coverage, layer depth, speed, vibration, dust deposition, ambient humidity, product temperature, anti-caking-coating position, sample access, and the transport time from sensor to the decision point. Avoid locating a sensor solely where there is space: the signal must represent the material involved in the operating action.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and commissioning: preserve a traceable relationship to the reference test</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Agree the laboratory reference method and reporting basis before building the online model. Collect time-stamped samples from the same material stream seen by the sensor, immediately seal them to limit humidity pickup or loss, and record product temperature. Include normal production variation as well as expected excursions: granule size, coating, recycle rate, cooler load, ambient conditions, and product grade. A sample taken later from a bagging hopper can be a poor calibration pair for a cooler-discharge signal.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Commission in stages: first demonstrate repeatable trend direction against the approved laboratory result; then set averaging, alarms, and named operator responses; only after that consider a closed-loop cooling or conditioning adjustment. Recheck the model after material, coating, cooling configuration, sample method, or conveyance conditions change. Online moisture data should support—not replace—granule-strength, size, dust, caking, and packaging tests.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits worth proving locally</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Continuous measurement gives the operating team earlier visibility of a changing process condition. With a defined response plan, it can help isolate cooler drift, direct laboratory checks to real excursions, and reduce the need to operate with an unnecessarily conservative cooling or conditioning margin. It does not prove a fixed reduction in caking, energy, or rejected product by itself. Compare the plant&apos;s own flowability, bagging interruptions, caking observations, cooler energy, product temperature, and reference-test results before and after commissioning.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A useful project definition includes the urea grade, normal moisture and temperature range, granule-size distribution, cooling and coating sequence, conveyor or chute geometry, storage environment, reference method, hazardous-area requirements, and the exact operator or PLC action expected when the trend changes. These details turn an online measurement into a credible process-control input rather than a standalone display.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.iso.org/standard/63123.html">ISO 18642:2016, Fertilizer and soil conditioners — Fertilizer grade urea — General requirements</SourceLink>. Current scope for solid fertilizer-grade urea, including sampling, preparation, storage, and transport context.</li>
        <li><SourceLink href="https://www.epa.gov/sites/default/files/2020-09/documents/final_background_document_for_urea_section_8.2.pdf">U.S. EPA, AP-42 Final Background Document for Urea, Section 8.2</SourceLink>. Granulation, cooling, screening, recycling, and anti-caking process context.</li>
        <li><SourceLink href="https://hub.ifdc.org/handle/20.500.14297/1712">IFDC, Manual for Determining Physical Properties of Fertilizer</SourceLink>. Test-method context for critical relative humidity, moisture absorption, flowability, caking, and granule properties.</li>
        <li><SourceLink href="https://scijournals.onlinelibrary.wiley.com/doi/abs/10.1002/jsfa.2933">García Barneto &amp; Ariza Carmona (2007), Journal of the Science of Food and Agriculture</SourceLink>. Karl Fischer moisture-profile work and its implications for urea-prill caking.</li>
        <li><SourceLink href="https://acsess.onlinelibrary.wiley.com/doi/full/10.1002/saj2.20778">Cabrera et al. (2024), Soil Science Society of America Journal</SourceLink>. Urea hygroscopicity and temperature-dependent critical-relative-humidity context.</li>
      </ul>
    </>
  );
}

function GlassBatchSilicaSandMoistureArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why silica-sand moisture belongs in the batch-house control plan</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Industrial silica sand is a principal glassmaking raw material. The <SourceLink href="https://pubs.usgs.gov/myb/vol1/2019/myb1-2019-silica.pdf">U.S. Geological Survey&apos;s 2019 silica yearbook</SourceLink> reports that silica sand accounted for more than 70% of total batch composition in glassmaking. At that proportion, a change in water carried by the sand can affect two connected calculations: the dry silica mass actually introduced by a wet-weight feeder and the water introduced with the raw material. Neither effect proves that a furnace problem will occur, but both are reasons to make the sand&apos;s condition visible before the mixer and charger.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The relevant moisture value should be defined before choosing a sensor. <SourceLink href="https://store.astm.org/c0566-19.html">ASTM C566</SourceLink> describes total evaporable moisture in aggregate as water on the surface and in the pores, while excluding chemically combined water. That is a useful reference-method concept for silica sand, but a glass plant still needs to document its own reporting basis, sampling plan, material temperature, and control limits. An online value is only useful when it is traceable to the laboratory value that the batch house has agreed to manage.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">A practical process impact: water changes the batch, not just the dryer load</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Many container- and sheet-glass operations use damp sand directly, while other glass applications dry and screen sand before use. A United Nations Industrial Development Organization technical guide gives a useful, process-specific illustration: it lists up to 4% sand moisture as acceptable without technological problems for the container- and sheet-glass cases discussed, and reports 2.3% total sheet-glass batch moisture when the sand contains 4% water versus 3.1% when it contains 5%. <SourceLink href="https://downloads.unido.org/ot/48/39/4839958/10001-15000_14709.pdf">The UNIDO guide</SourceLink> should be read as historical technical context—not a universal target for a modern furnace, recipe, cullet ratio, or batch system.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        In day-to-day operation, rainfall, stockpile drainage, washing performance, reclamation, and residence time in a silo can shift the sand condition faster than intermittent sampling reveals it. If a feeder doses sand by wet mass, rising moisture reduces the dry-sand fraction of that delivered mass. If the batch recipe assumes a stable raw-material condition, the plant can unintentionally move both the dry-material proportion and batch water. The right response is recipe- and plant-specific: trend the change, verify it against samples, and define who adjusts the feed calculation or process conditions.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a conveyor carrying a changing-depth layer of silica sand, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer measurement with load compensation is a strong engineering option when the control question is total moisture through the moving bed, particularly where thickness, dust, or outdoor light can vary. Place it where the material is well distributed and where the result arrives early enough to support a feeder or drying decision.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can be evaluated for a consistently presented, exposed sand surface when rapid surface-trend information is the required signal. Its suitability depends on layer uniformity, particle-size distribution, sensor stand-off, background, and window cleanliness. The selection should follow the material presentation and the control action, not a generic accuracy claim. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">technology overview</Link> explains the distinction between these measurement approaches.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Choose a measurement point that represents the dosing decision</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>After dewatering or drying, before storage:</strong> use this point to observe the condition sent to the batch-house silo and to distinguish process changes from later moisture pickup.</li>
        <li><strong>On the reclaim conveyor from the sand silo:</strong> use this point when the feeder correction must reflect the material actually going to weighing. It is often the most actionable location.</li>
        <li><strong>Before the mixer:</strong> use it as a verification point when multiple storage or transfer steps may change the material. It should complement, rather than replace, control upstream.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The final location should be confirmed by a site survey: examine belt coverage, bed-depth range, speed changes, vibration, metal clearance, buildup, wash-down exposure, access for reference samples, and the time delay between the sensor and the feeder. For broader application context, see ALZRO&apos;s <Link href="/industries/sand-glass-fiber" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sand and glass-fiber materials page</Link>.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and commissioning: build a usable online-to-lab relationship</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Collect time-stamped reference samples from the same stream observed by the sensor, then analyze them using the plant&apos;s approved method. ASTM C566 notes that a test result can be more reliable than the representativeness of the sample itself; that warning is especially relevant for segregating bulk materials. Cover ordinary and wet excursions, as well as realistic changes in particle size, source, temperature, bed depth, and operating rate. Account for conveyor travel and laboratory delay before pairing any result with the online record.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Commission in stages. First confirm signal stability and trend direction; then set averaging, alarms, and the operator response; only after that evaluate automatic feed or dryer adjustments. Review the calibration after a new sand source, a material-size change, a major equipment modification, or a mismatch between the online trend and verification samples.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to verify locally</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The practical benefit of continuous measurement is earlier evidence of a raw-material change. It can help the batch team target laboratory checks, identify wet-stockpile events sooner, and avoid relying on an unnecessarily conservative dryer setting. It does not guarantee a fixed furnace-energy reduction, batch-quality gain, or feeder correction on its own. Track moisture, wet and dry feed mass, batch-water correction, dryer energy, and verification results before and after commissioning to establish a plant-specific business case.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://pubs.usgs.gov/myb/vol1/2019/myb1-2019-silica.pdf">U.S. Geological Survey, Mineral Yearbook: Silica, 2019</SourceLink>. Glassmaking-sand use and batch-composition context.</li>
        <li><SourceLink href="https://store.astm.org/c0566-19.html">ASTM C566, Standard Test Method for Total Evaporable Moisture Content of Aggregate by Drying</SourceLink>. Reference-method definition and sampling context.</li>
        <li><SourceLink href="https://downloads.unido.org/ot/48/39/4839958/10001-15000_14709.pdf">UNIDO, Glass Production Technology in Developing Countries</SourceLink>. Glass-batch moisture examples, sand handling, and batch-house context.</li>
      </ul>
    </>
  );
}

function GlassFiberRovingDryingArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">The moisture value must describe the glass-fiber process actually being controlled</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        In continuous glass-fiber production, an aqueous sizing is applied to freshly formed filaments before the strand is gathered and wound into a forming package. Drying removes water from that sizing; a subsequent thermal stage can cure the dried sizing. This distinction matters because a plant may be controlling water removal, sizing condition, or a downstream package-release requirement—not simply “moisture” as one universal product property. A recent glass-fiber drying patent documents wet forming packages with 8% to 12% moisture by total undried package weight in its example set, then describes drying to much lower residual levels. <SourceLink href="https://patents.google.com/patent/US11981599B2">The published process description</SourceLink> is useful evidence of the large water-removal duty, but its example values are not a product specification for every glass type, sizing, tex, package geometry, or customer application.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Keep moisture separate from other laboratory properties. <SourceLink href="https://www.iso.org/standard/59249.html">ISO 1887:2014</SourceLink> specifies determination of <em>combustible-matter content</em> for textile-glass products including rovings, chopped strands, yarns, and mats. That test can be important for sizing or binder verification, but it is not automatically the same as an online water measurement. Before commissioning any instrument, state whether the reference value is package mass loss, water content, an oven-dry loss, or a separate sizing/combustible-matter test.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Why drying uniformity is harder than an average endpoint</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A forming package is a wound, permeable body, not a flat and uniform sheet. Its outer layers can experience drying conditions before its core. The difference is material: a peer-reviewed study of glass-fiber cakes measured temperature, vapour pressure, and water-content distribution during hot-air drying and attributed inward collapse to external pressure caused by steam pressure in the fibre layer. <SourceLink href="https://www.jstage.jst.go.jp/article/fiber1944/53/1/53_1_34/_article/-char/en">That study</SourceLink> is a useful reminder that a final average value can hide an internal drying gradient.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For production, variation can come from sizing add-on, strand count, tex, package diameter, winding density, package loading, dryer-zone temperature, air flow, residence time, and ambient conditions. A laboratory sample taken after cooling may validate a release result, but it does not show which dryer zone caused an excursion or whether the material was dry enough at the moment it left the dryer. Continuous, time-stamped process data is most useful when it is paired with those operating variables and with correctly time-aligned laboratory checks.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Choose the online measurement point around material presentation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The choice between an optical surface reading and a through-layer bulk reading should follow the form of the glass fibre at the measurement point. On a consistently presented, exposed web or a thin, even layer of chopped strand, a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can be evaluated for rapid trend information. It needs stable stand-off distance, good coverage, a clean optical path, and a validation set that includes the actual sizing, glass grade, strand geometry, and temperature range.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        When the control question is water through a thicker and changing material layer—for example, a conveyed fibre mat, a uniform chopped-strand bed, or another bulk presentation—evaluate a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer configuration and load compensation are relevant engineering questions where material mass or layer thickness varies. Neither approach should be assumed to measure reliably through a tightly wound package without a site-specific feasibility test; package geometry and the desired control action must come first.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Useful locations commonly include a continuous strand or chopped-fibre section after the main dryer, a post-cooling transfer point before packaging, or a conversion line where moisture pickup must be detected before downstream processing. ALZRO&apos;s <Link href="/industries/sand-glass-fiber" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sand and glass-fiber application page</Link> provides the broader application context. Avoid installing only where access is convenient: the selected point must present material consistently and leave enough time to act on a dryer, air-flow, line-speed, or quality-hold decision.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and installation considerations</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Define the reference method and basis:</strong> record exactly what the laboratory reports, its conditioning and calculation basis, sample mass, and whether it includes any non-water volatile loss. Do not fit an online water signal to a combustible-matter result without understanding the difference.</li>
        <li><strong>Collect representative, time-matched samples:</strong> pair laboratory samples with the exact material seen by the sensor, allowing for conveyor travel, dryer residence time, cooling, and sampling delay. Include the normal operating range rather than only nominally good product.</li>
        <li><strong>Include process variation in the model:</strong> test the expected sizing formulations, glass types, tex, strand or mat thickness, temperature, and loading. A calibration built on one fibre presentation may not remain valid after a material or recipe change.</li>
        <li><strong>Protect the measuring environment:</strong> document dust, moisture condensation, vibration, optical-window fouling, electrical noise, metal clearances, and safe access for cleaning and reference checks.</li>
        <li><strong>Commission in stages:</strong> prove repeatable trend direction first; then set an averaging interval and alarm logic; only afterwards use the signal for operator guidance or automated dryer adjustments.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy questions worth measuring on site</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The value of online measurement is earlier process visibility, not a claim that one sensor fixes every roving-quality issue. A dryer supplier describes the potential sensitivity of glass-fibre drying to package density, fibre count, finishing chemistry, and final-moisture condition; its published comparison reports 2 to 4 hours for one radio-frequency roving process versus 20 to 30 hours for conventional hot-air circulation. <SourceLink href="https://www.stalam.com/en/technical/dryers-for-glass-fibres/">That supplier comparison</SourceLink> is technology-specific, but it illustrates why plants should measure their own residence time, energy input, product condition, and moisture variation rather than apply a generic energy-saving percentage.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        With a disciplined response plan, continuous data can help a team identify drying drift sooner, target laboratory checks at real excursions, and avoid operating an unnecessarily conservative drying margin. Track the site&apos;s own package rejection, repeat-drying, dryer energy, line speed, and laboratory verification results before and after implementation. For selection principles that apply across fibre and bulk-solid applications, see ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online moisture-measurement technology overview</Link>.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.iso.org/standard/59249.html">ISO 1887:2014, Textile glass — Determination of combustible-matter content</SourceLink>. Scope and test context for textile-glass products.</li>
        <li><SourceLink href="https://www.jstage.jst.go.jp/article/fiber1944/53/1/53_1_34/_article/-char/en">Sato, Aratani &amp; Takeda (1997), “Experimental Research on Glass-Fiber Cake Deformation in Drying Process”</SourceLink>. Peer-reviewed evidence on water-content distribution, vapour pressure, and drying deformation.</li>
        <li><SourceLink href="https://patents.google.com/patent/US11981599B2">US 11,981,599 B2, Process for drying wet glass-fibre forming packages</SourceLink>. Published process descriptions and example moisture-removal data; not a universal product target.</li>
        <li><SourceLink href="https://www.stalam.com/en/technical/dryers-for-glass-fibres/">Stalam, Dryers for Glass Fibres</SourceLink>. Supplier process comparison and examples of package-density and finishing-chemistry considerations.</li>
      </ul>
    </>
  );
}

function WoodFiberboardArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why wood-fiber moisture deserves a control point</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        In MDF and particleboard production, moisture is not only a finished-board test. It is a process variable that changes how fibers or particles move through storage, resin blending, mat forming, and the hot press. Wood is hygroscopic: its moisture condition changes with surrounding temperature and relative humidity, and that exchange affects its physical behavior. The <SourceLink href="https://research.fs.usda.gov/download/treesearch/37428.pdf">USDA Forest Products Laboratory Wood Handbook</SourceLink> notes that freshly sawn wood can range from about 30% to more than 200% moisture content, depending on species and wood section. That is why incoming furnish should never be treated as a fixed condition.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The operating target is product- and recipe-specific, not a universal percentage. For conventional particleboard, the same USDA reference reports mat moisture of 8% to 12% at hot pressing, falling to roughly 5% to 9% during pressing. Those figures are useful commissioning context, not a substitute for a plant&apos;s board specification, resin system, density profile, or press recipe.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: average moisture can hide a moving process</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Grab samples can verify a laboratory value, but they can miss short-term variation caused by wet chip deliveries, uneven dryer loading, changes in storage residence time, or shifts in ambient humidity. A single average also cannot show whether wet and dry pockets are reaching the blender. For a fiberboard line, that distinction matters because resin addition, furnish flow, and press response are all sensitive to the condition of the material actually entering the next step.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Moisture also changes heat and mass transfer during pressing. The USDA Forest Service review of hot-pressing research explains that initial mat moisture influences internal temperature rise and that heat and mass transfer are interdependent. Excess vapor pressure must be managed; simply increasing moisture or press temperature is not a reliable correction. <SourceLink href="https://research.fs.usda.gov/treesearch/24924">The Forest Service&apos;s hot-pressing review</SourceLink> further identifies vapor release as a practical limit on higher-moisture pressing approaches.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">A recommended online measurement approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Start with the control decision, then choose the sensing location. For exposed, relatively even layers of wood fiber on a conveyor, a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can provide rapid trend data without contacting the material. Position it after drying or conditioning and before the blender when the goal is to stabilize furnish entering resin application.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        If the question is moisture through a deeper, denser bed rather than at the exposed surface, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link> instead. It is designed for a through-belt or chute installation and can be a better fit where bed depth varies or bulk moisture is the control variable. The measurement method should follow material presentation; no single instrument setup is appropriate for every wood-fiber line.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Where to install the sensor</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>After fiber drying or conditioning:</strong> use the signal to identify feed and dryer changes before they reach resin blending.</li>
        <li><strong>Before the blender:</strong> relate moisture trend to resin-addition strategy and furnish flow, while retaining the plant&apos;s established formulation limits.</li>
        <li><strong>After blending or mat formation:</strong> use a second, application-reviewed point when the process needs confirmation of the material presented to the press.</li>
        <li><strong>At finished-board conditioning:</strong> use quality trending and moisture-release checks; this point is not a replacement for control upstream of the press.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The <Link href="/industries/wood-fiber-board-materials" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">wood fiber and board materials application page</Link> summarizes common conveyor and conditioned-fiber installation points. A site survey should verify belt coverage, stand-off distance, vibration, dust accumulation, material depth, and access for cleaning before any final placement is approved.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and commissioning: make the online value useful</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Build the calibration against representative samples taken from the same material stream and analyzed with the plant&apos;s approved reference method. Include the normal operating range as well as expected species, particle-size, resin, and temperature changes. Keep time-stamped samples so the laboratory result is paired with the correct online reading rather than with a later material batch.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        During commissioning, define the required response time and averaging window, then compare trend direction before closing a control loop. Check for signal shifts caused by belt exposure, layer thickness, dust on an optical window, or changes in the material background. Use routine reference checks to verify model health; recalibrate when the furnish or process formulation changes materially.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to evaluate</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The practical benefit is earlier visibility, not a claim that moisture measurement alone fixes board quality. When a reliable online signal is connected to a disciplined operating response, a plant can investigate dryer drift sooner, avoid operating with an unnecessarily conservative drying margin, and make sampling more targeted. This supports steadier furnish preparation and gives the press team better context when density, bonding, thickness, or surface defects begin to move.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For an application review, document the wood species mix, moisture range, conveyor geometry, material depth, dryer location, and the decision the signal must support. That information is more valuable than selecting a sensor solely from a nominal accuracy figure.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://research.fs.usda.gov/download/treesearch/37428.pdf">USDA Forest Products Laboratory, Wood Handbook: Moisture Relations and Physical Properties of Wood, Chapter 4</SourceLink>. Definitions, hygroscopic behavior, and green-wood moisture context.</li>
        <li><SourceLink href="https://www.fpl.fs.usda.gov/documnts/fplgtr/fplgtr113/ch10.pdf">USDA Forest Products Laboratory, Wood-Based Composites and Panel Products, Chapter 10</SourceLink>. Conventional particleboard mat and post-press moisture ranges.</li>
        <li><SourceLink href="https://research.fs.usda.gov/treesearch/24924">USDA Forest Service, Dynamic Control of Moisture During Hot Pressing of Wood Composites</SourceLink>. Pressing, vapor release, and manufacturing context.</li>
      </ul>
    </>
  );
}

function CarbonBlackPelletDryingArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why residual moisture is a real carbon-black process variable</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Carbon black is commonly converted into pellets to improve handling after production. In the wet-pelletizing route, water and a binding agent are added in a pin mixer, then the pellets are dried in a rotary dryer. <SourceLink href="https://orioncarbons.com/wp-content/uploads/2025/03/What-is-carbon-black-brochure.pdf">Orion&apos;s 2025 carbon-black technical brochure</SourceLink> describes this sequence and notes that the binding agent helps the pellets resist attrition during processing and transport. The dryer therefore has two connected jobs: remove water reliably and preserve a pellet that can still be handled and dispersed as intended.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The relevant laboratory value is not always a pure water value. <SourceLink href="https://store.astm.org/d1509-24.html">ASTM D1509-24</SourceLink> defines heating loss for carbon black at 125°C and states that the loss is primarily moisture, while other volatile materials may also be lost. It also identifies carbon black as hygroscopic: uptake depends on surface area, relative humidity, ambient temperature, and exposure time. For process control, that means the online result, the laboratory reference method, the sampling time, and the product grade must be defined together rather than treated as interchangeable numbers.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: black pellets, changing bed depth, and a delayed reference</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A grab sample from dryer discharge can confirm a batch result, but it cannot show the trend while material is still moving through the dryer. Feed-water changes, pellet-size distribution, burner response, recycle, and residence-time shifts can all change residual moisture before the next laboratory result is available. Sampling also needs careful timing: a sample collected after cooling, screening, or storage may not represent the material that was at the sensor when the control decision was made.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Carbon black adds a second challenge. Its dark surface and the possibility of a thick or uneven moving bed make it important to distinguish surface moisture indication from a bulk measurement. Optical instruments should not be assumed to perform identically across all black grades and pellet presentations; a representative feasibility test is essential. Where the control question is the moisture through the material layer, a through-belt measurement with load compensation is often the more direct engineering choice.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a continuous belt or chute carrying a variable-depth bed of carbon black pellets, evaluate a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A microwave installation places the transmitter and receiver on opposite sides of the moving material so the signal passes through the full layer; its load-compensation option is intended for changing material thickness. That makes it a strong candidate where the control action is a dryer-energy, feed-water, or residence-time adjustment based on bulk residual moisture.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> may still be worth evaluating for a thin, consistently presented surface layer when rapid surface-trend information is the goal. However, the material&apos;s low reflectance, dust, and product-to-product optical differences must be proven during a site trial. Do not select the method from a nominal accuracy figure alone; select it from the material presentation and the control decision.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation points that produce useful data</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Dryer discharge conveyor:</strong> the preferred control point when the signal needs to reflect the final drying result before storage or screening.</li>
        <li><strong>After cooling, before storage:</strong> useful for product-release trending and for identifying moisture pickup or process drift between hot discharge and the silo.</li>
        <li><strong>Before bulk loading or bagging:</strong> a verification point when shipment condition is critical; it should complement, not replace, control at dryer discharge.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        At every location, inspect belt coverage, bed-depth range, vibration, metalwork clearance, dust deposition, access for maintenance, and the safe routing of cables or process connections. Carbon-black transfers also deserve special care for pellet breakage. Orion notes that conveying choice should account for pellet hardness, while Cabot&apos;s <SourceLink href="https://www.cabotcorp.com/solutions/applications/industrial-rubber-products/dispersion">dispersion guidance</SourceLink> describes the same tradeoff: pellets must be soft enough to break down in compounding, but hard enough to convey. The sensor should monitor the line without becoming a mechanical source of attrition.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and commissioning: align online and laboratory data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Use the plant&apos;s approved reference method and record whether it reports moisture or heating loss. For an ASTM D1509 comparison, remember that the method&apos;s heating loss can include volatile material other than water; treated grades with added volatiles require separate consideration. Collect time-stamped samples from the exact stream seen by the sensor, allow for transport delay to the sample point, and cover the normal operating moisture range rather than calibrating only around one convenient value.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Commission in stages. First verify repeatable trend direction against laboratory results. Then set filtering and response time so the value is stable enough to use but not so slow that it hides a dryer upset. Only after repeatable operation should the signal be connected to an advisory or closed-loop control strategy. Recheck the model when the plant changes grade, pelletizer binder, bed depth, furnace feedstock, or laboratory method.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">What better moisture visibility can support</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Online moisture data does not replace pellet-strength, sieve, density, dispersion, or safety testing. It gives operators earlier visibility into a drying variable that affects the decisions around energy and product release. Used with a disciplined operating response, it can reduce reliance on delayed samples, help avoid an unnecessarily conservative drying margin, and make laboratory checks more targeted. This is relevant to both producer operations and downstream <Link href="/industries/rubber-additives" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">rubber-additive handling</Link>, where predictable pellet condition supports stable conveying and compounding.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A sound application review starts with the pellet grade, expected residual-moisture range, dryer and conveyor layout, bed-depth variation, dust conditions, reference-test procedure, and the decision the signal must support. Those details will determine whether an online measurement point can deliver an actionable process value.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://store.astm.org/d1509-24.html">ASTM D1509-24, Standard Test Methods for Carbon Black—Heating Loss</SourceLink>. Scope, 125°C conditioning, hygroscopicity, and the distinction between heating loss and moisture.</li>
        <li><SourceLink href="https://orioncarbons.com/wp-content/uploads/2025/03/What-is-carbon-black-brochure.pdf">Orion, What Is Carbon Black? (2025)</SourceLink>. Wet pelletizing, rotary drying, pellet handling, and carbon-black application context.</li>
        <li><SourceLink href="https://www.cabotcorp.com/solutions/applications/industrial-rubber-products/dispersion">Cabot, Dispersion in Industrial Rubber Products</SourceLink>. The tradeoff between pellet breakdown for dispersion and sufficient hardness for conveying.</li>
      </ul>
    </>
  );
}

function SinterMixMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why sinter-mix water is a process variable, not a fixed recipe number</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Before iron ore fines are charged to a sinter strand, they are blended with fluxes, fuel, and return fines, then granulated with water to form quasi-particles. The point of water addition is not simply to reach one percentage on a display. It is to create enough capillary binding for fine particles to adhere to coarser nuclei while preserving the voidage needed for gas to pass through the green bed.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The target must follow the actual blend. In a Kobe Steel study published in <SourceLink href="https://www.jstage.jst.go.jp/article/isijinternational/49/5/49_5_618/_article">ISIJ International</SourceLink>, the added moisture that maximized packed-bed permeability was below the saturation moisture for every ore tested when size distribution was held constant; adding more coarse particles also shifted the optimum toward lower moisture. That is a practical warning against copying a target from a different ore blend, season, or fines ratio.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: total water is not always water available for granulation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Moisture that is absorbed into porous ore is not necessarily available at particle contacts to build stable granules. A 2018 <SourceLink href="https://www.jstage.jst.go.jp/article/isijinternational/58/8/58_ISIJINT-2018-141/_html/-char/en">ISIJ International granulation study</SourceLink> defines available granulation water as total water added minus water absorbed by the feed materials, and reports that a higher fraction near 0.1 mm tends to reduce permeability and increase the moisture needed for granulation. Incoming moisture, particle-size distribution, porosity, and blend composition therefore all belong in the control context.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Water distribution also has a time component. A review of iron-ore granulation research reports that the ores it cites reached 68% to 78% of final water saturation after 60 seconds of immersion, while complete saturation typically took 10<sup>5</sup> seconds. <SourceLink href="https://www.jstage.jst.go.jp/article/isijinternational/63/4/63_ISIJINT-2022-460/_html/-char/en">The review</SourceLink> uses this behavior to explain why ore texture and water migration matter during granulation. In plant terms, a sample or instrument reading taken immediately after spraying may not represent the same state as the material arriving at the strand.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">What the process impact looks like</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Too little available moisture can leave fines poorly attached and reduce bed permeability. Too much can over-wet the mix, deform granules, reduce voidage, and add water that must later be evaporated. The permeability response is usually a curve rather than a straight line: the 2018 study found permeability initially rose with added moisture, reached a maximum, then fell at higher moisture for the tested mixes.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The operating window can move when mixing changes. In a 2020 study of a 100% fine-grained iron-ore material, intensive mixing reduced the reported proper moisture consumption from 9.25% to 8.75% while improving granulation and sinter quality. <SourceLink href="https://www.sciencedirect.com/science/article/pii/S2238785420319037">That result</SourceLink> is not a recommended plant target; it is evidence that mixer action and water distribution can change the amount of water a specific blend needs.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a mixed, variable-depth sinter stream on a conveyor, start by evaluating a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-belt measurement is a logical fit when the control question is the average moisture through the moving layer rather than only the exposed surface. Load compensation should be included in the application review where bed depth varies, because a moisture signal that does not account for changing mass can confuse a thickness change with a water change.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can be evaluated for a thin, even, exposed material layer where fast surface-trend information is the objective. It should not be assumed to represent the bulk of a deep or uneven sinter bed. Method selection should be based on the material presentation, dust and steam conditions, depth range, and the specific control decision—not a nominal accuracy figure alone.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation points that support a useful control loop</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>After water addition and primary mixing:</strong> use the trend to confirm whether the initial addition is moving with incoming-material changes.</li>
        <li><strong>At granulator or mixer discharge:</strong> use a representative, settled material stream to judge the condition entering the sinter feed conveyor.</li>
        <li><strong>Before strand feed:</strong> use as a verification point when transport, return-fines changes, or water migration could make the final feed differ from the earlier reading.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The <Link href="/industries/sinter-mix" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">ALZRO sinter-mix application page</Link> outlines these preparation, granulation, and bed-feed locations. At each candidate point, confirm belt coverage, material depth and segregation, chute geometry, vibration, metalwork clearance, dust buildup, and access for cleaning and reference sampling. A sensor must see a representative cross-section of the stream before its value can be used for water control.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and commissioning: connect the number to plant performance</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Calibrate against time-stamped, representative samples collected from the same stream and analyzed by the plant&apos;s approved moisture method. Document the wet-basis or dry-basis convention, transport delay between sensor and sample point, averaging window, and bed-depth range. Collect samples across normal operating conditions instead of fitting the model only around one convenient value.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        During commissioning, compare online moisture trends with permeability, mixer torque or power, suction conditions, granule-size observations, and sinter performance according to the plant&apos;s existing practice. Begin with operator guidance or a bounded advisory signal. Only consider automatic water trimming after the signal has remained stable through normal changes in ore source, return-fines rate, and weather. Revalidate the calibration when those material conditions change materially.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to evaluate</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Continuous moisture visibility does not replace granule-size checks, permeability testing, fuel control, or final sinter-quality testing. It provides an earlier input for keeping granulation near the plant&apos;s validated operating window. Used with disciplined operating rules, it can help teams identify moisture drift sooner, reduce trial-and-error adjustment after a blend change, and avoid carrying unnecessary water into the thermal process.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A sound project definition starts with the ore and return-fines recipe, incoming moisture variation, fines distribution, water-addition method, mixer residence time, belt depth, site conditions, reference method, and intended control action. Those facts determine whether an online moisture value will be a useful process variable rather than simply another number on the control screen.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.jstage.jst.go.jp/article/isijinternational/49/5/49_5_618/_article">Matsumura et al., ISIJ International 49 (2009), 618–624</SourceLink>. Ore-specific optimum moisture, saturation behavior, and particle-size effects.</li>
        <li><SourceLink href="https://www.jstage.jst.go.jp/article/isijinternational/58/8/58_ISIJINT-2018-141/_html/-char/en">Zhou et al., ISIJ International 58 (2018)</SourceLink>. Available granulation water, particle-size distribution, and packed-bed permeability.</li>
        <li><SourceLink href="https://www.jstage.jst.go.jp/article/isijinternational/63/4/63_ISIJINT-2022-460/_html/-char/en">Zhou et al., ISIJ International 63 (2023)</SourceLink>. Review of water migration, moisture capacity, and iron-ore granulation technology.</li>
        <li><SourceLink href="https://www.sciencedirect.com/science/article/pii/S2238785420319037">Gan et al., Journal of Materials Research and Technology 9 (2020), 14443–14453</SourceLink>. Intensive mixing, water distribution, and fine-grained sinter-feed results.</li>
      </ul>
    </>
  );
}

function FoundryGreenSandMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why water percentage is not the whole green-sand control problem</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Green sand is a working system of base sand, bentonite or another clay binder, water, and often carbonaceous or other additions. Water activates the clay so that it can bind the grains, but the same total water percentage can behave differently after a change in active clay, fines, return-sand temperature, new-sand addition, or mulling history. The <SourceLink href="https://www.afsinc.org/completed-afs-funded-research-projects-2018">American Foundry Society (AFS)</SourceLink> describes green-sand control as dynamic because water, clay, additives, and grain surface area all change during production. A useful moisture target is therefore a plant-specific operating window, not a number copied from a different foundry.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        This distinction matters at the molding machine. A foundry can have a moisture value that looks normal while compactability, green strength, permeability, or flow behavior has shifted. AFS identifies compactability as one of the industry&apos;s most widely used checks for confirming that discharged molding sand is adequately prepared before molding. Its sand-testing curriculum also lists separate moisture determination, active-clay, specimen-preparation, compression-strength, and wet-tensile procedures—evidence that moisture is important but not a stand-alone release test.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: water must be interpreted with clay and temperature</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        In bentonite-bonded sand, some water is held by the clay while some can remain more freely available. Foundry Management &amp; Technology reports that free water can contribute to penetration and surface defects, steam generation during pouring, and dimensional instability; it also notes that there is no accepted routine method to quantify the free-water-to-temper-water ratio. In other words, an online instrument can show total moisture quickly, but it cannot by itself diagnose every cause of a green-sand property change.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The moisture requirement also moves with clay level. The same technical review illustrates a 40 green-compression-strength example in which approximately 1.8% moisture was associated with 5% clay, about 3% with 7% clay, and more than 4.5% with 12% clay. These are illustrative relationships from one reference, not a recipe or production specification. They explain why a moisture controller should be commissioned against each foundry&apos;s own sand system, process temperature, and molding method.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Process impact: control the condition delivered to molding</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Moisture variation can begin with hot return sand, changing ambient humidity, delivery delay, or a production pause, then become visible only after the sand reaches the molding machine. In an AFS conference case study, the listed contributors included return-sand moisture fluctuations and no batch-weight measurement. A separate AFS presentation identifies temperature, humidity, delivery time, and production pauses as reasons that moisture and compactability can move between the muller and the molding line.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The practical consequence is not simply &ldquo;add water when the value is low.&rdquo; A change in moisture should trigger a structured check: verify sand temperature and batch mass, compare compactability and green properties, review active-clay or additive trends, then confirm that the response is reaching the point of use. For example, a materials study using AFS specimen preparation optimized one specific green-sand system at 3.125 wt% water and 8.33 wt% bentonite; it reported 40% compactability for river-bed sand and 32% for sea-beach sand. The contrast shows how base sand and formulation can alter the result even under controlled testing.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a representative, evenly distributed green-sand layer on a conveyor after the muller or cooler, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> as a rapid total-moisture trend. The aim is to shorten the time between a changing return-sand condition and an operator&apos;s response; it is not to replace the foundry&apos;s compactability, strength, permeability, active-clay, or defect-analysis program.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The NIR method needs a stable optical presentation. Select a point with consistent belt coverage, limited segregation, an appropriate stand-off distance, and access to keep the viewing window clean. Where the control question is moisture through a deep or variable-depth bulk stream rather than the exposed surface, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link> and review bed-depth compensation. Method selection should follow material presentation and the control decision, not a brochure accuracy figure alone.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation and calibration checklist</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Measure after the condition is established:</strong> place the sensor after water addition and sufficient mulling or cooling, not immediately at a location where water is still unevenly distributed.</li>
        <li><strong>Measure near the control decision:</strong> add a verification point near the molding machine if transport, storage, or temperature changes can make muller discharge unrepresentative.</li>
        <li><strong>Time-align reference samples:</strong> pair the online value with samples from the same stream, accounting for belt travel and laboratory turnaround. Use the foundry&apos;s approved oven or infrared procedure; AFS lists both infrared and oven moisture methods for molding sand.</li>
        <li><strong>Cover normal variation:</strong> collect calibration and verification data across return-sand temperatures, new-sand additions, clay/additive changes, and the normal moisture window—not only near one setpoint.</li>
        <li><strong>Start with advisory control:</strong> verify repeatable direction and operating rules before automating water trims. Revalidate after material, additive, or process changes that materially affect the sand system.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The <Link href="/industries/sand-glass-fiber" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">ALZRO sand and glass-fiber application page</Link> outlines related bulk-material installation considerations. For a foundry project, also document conveyor geometry, material layer, dust, vibration, window-cleaning access, temperature, sampling location, and the PLC action expected from a moisture deviation.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and operating benefits to evaluate</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A credible benefit case is faster process visibility, not a promise that moisture sensing alone eliminates casting defects. When combined with compactability and sand-property testing, a continuous trend can help a team detect return-sand or muller drift earlier, target laboratory samples, and maintain a clearer record of the sand condition actually delivered to molding. That gives quality and process teams a better basis for investigating molding variation before it becomes a repeatable casting problem.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Before selecting a system, define the sand recipe, active-clay and additive controls, normal temperature and moisture ranges, muller and conveyor sequence, reference test method, response time, and the exact operator or control-system action. Those details turn an online moisture number into a useful part of green-sand control.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.afsinc.org/e-learning/sand-testing">American Foundry Society, Sand Testing</SourceLink>. AFS procedures for infrared and oven moisture determination, active clay, strength, and specimen preparation.</li>
        <li><SourceLink href="https://www.afsinc.org/schedules/3867">American Foundry Society, 2022 Sand Casting Conference</SourceLink>. Compactability practice, line-to-molding variation, and the reported optical-analyzer case study.</li>
        <li><SourceLink href="https://www.afsinc.org/completed-afs-funded-research-projects-2018">American Foundry Society, Completed Funded Research Projects</SourceLink>. Dynamic interaction of water, clay, additives, and sand grain surface area in green-sand control.</li>
        <li><SourceLink href="https://www.foundrymag.com/molds-cores/article/21280808/classifying-h2o-in-green-sand">Ring, Foundry Management &amp; Technology (2024), Classifying Water in Green Sand</SourceLink>. Clay activation, free and temper water, and the clay-dependent moisture example.</li>
        <li><SourceLink href="https://www.jstage.jst.go.jp/article/matertrans/advpub/0/advpub_MT-F2022003/_pdf">Pandya et al., Materials Transactions, Optimization of Sea Beach Sand Composition for Cast Iron Foundry Applications</SourceLink>. AFS-method test preparation and formulation-specific water, bentonite, and compactability results.</li>
      </ul>
    </>
  );
}

function DriedNoodleMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why the drying curve matters as much as the final number</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Dried-noodle manufacture is a controlled water-removal process, not simply a final inspection step. As a noodle strand moves through a drying tunnel, moisture leaves the surface first and then migrates outward from the interior. Temperature, relative humidity, airflow, strand geometry, flour composition, and line loading all affect that balance. A study in <SourceLink href="https://www.mdpi.com/2304-8158/13/2/268">Foods</SourceLink> describes moisture content and water activity as strongly linked to texture transformation during Chinese dried-noodle drying, and notes that faster internal moisture diffusion at elevated temperature can create an overly hardened surface layer. The practical consequence is that a passing final average does not, by itself, prove that the drying process was uniform.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The product target must be tied to the relevant specification and market. For example, <SourceLink href="https://www.fao.org/input/download/standards/10658/CXS_249e.pdf">Codex CXS 249-2006</SourceLink> sets a maximum moisture content of 10% for fried instant noodles and 14% for non-fried instant noodles; it does not apply to pasta. For a separate U.S. procurement specification, <SourceLink href="https://www.ams.usda.gov/sites/default/files/media/CID%20Noodles%2C%20Egg%2C%20Enriched.pdf">USDA AMS enriched shelf-stable egg noodles</SourceLink> have a 13.00% maximum moisture requirement. These are examples, not universal production setpoints: each plant should use the legal, customer, formulation, and shelf-life requirements that govern its own product.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: a laboratory result arrives after the process has moved on</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A grab sample can establish the release value, but it is an intermittent result. It can miss short periods of under-drying after a humidity change, uneven airflow across a wide belt, a dryer-zone upset, or moisture pickup during cooling. It also provides limited warning when the outer surface dries faster than the strand interior. Research on dried spaghetti confirms that cracks formed during drying reduce commercial value and quality, which makes prevention and early process visibility more useful than finding defects only at final inspection.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Moisture content and water activity answer different questions. Moisture content is the mass of water in the product, while water activity describes the availability of that water. The <SourceLink href="https://www.mdpi.com/2304-8158/13/2/268">Foods study</SourceLink> reports that water activity can be a better predictor of texture change in practical testing. An online moisture instrument should therefore complement—not replace—the plant&apos;s validated water-activity, microbiological, sensory, and packaging verification program where those controls apply.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For exposed noodle strands or dough sheets travelling on a stable conveyor, a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can be evaluated as a fast trend measurement. The most useful application is normally at the end of the main drying section, or after equilibration and cooling, where the signal represents the product sent to packaging. It should view a consistently covered, representative section of the belt rather than gaps, overlaps, or a single edge of the product flow.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        When the line uses a deep, dense bulk transfer rather than an exposed sheet or strand layer, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link> for a through-belt or chute installation. Microwave measurement can be a better fit when the control question is bulk moisture through a changing material layer. The right method depends on how the product is presented at the measurement point, not on a generic accuracy comparison.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation points that make the signal actionable</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>After the main drying zone:</strong> trend water removal before the product enters final conditioning, where operators can check the response to dryer temperature, humidity, airflow, or belt-speed changes.</li>
        <li><strong>After equilibration or cooling:</strong> verify the moisture condition of material approaching packaging; this point can reveal whether the finished product differs from the earlier dryer-outlet trend.</li>
        <li><strong>Before packaging:</strong> use a representative, stable product presentation for final online trending and targeted release sampling.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The <Link href="/industries/grain-noodle-processing" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">ALZRO dough sheet and dried noodle application page</Link> shows common locations from forming through final drying and packing. During the site survey, check optical stand-off distance, belt vibration, lane coverage, strand overlap, ambient light, dust or flour accumulation, cleaning access, and the transport time between the sensor and any reference-sample point.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and commissioning: keep the online value traceable to the approved method</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Define the reference method before fitting the online model. Codex CXS 249-2006 specifies an oven method at 105°C and reports moisture as loss in mass; it specifies two hours for fried instant noodles and four hours for non-fried noodles. A plant may be governed by another validated method, but it should document that method, its sample preparation, and whether results are reported on a wet basis or dry basis. Compare the online reading only with samples that come from the same material stream and are time-aligned for transport delay.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Build the calibration with representative samples across the normal product range: recipes, noodle thicknesses, flour changes, line speeds, drying conditions, and final moisture values. Keep routine checks after commissioning, especially after recipe or packaging changes. Begin with a displayed trend and operator response rules; introduce any automatic dryer adjustment only after the signal has proved stable through normal production variation and has been reviewed within the plant&apos;s food-safety and quality system.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to evaluate</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The immediate benefit of continuous measurement is earlier detection of drift, not a promise that a sensor alone will prevent every defect. Used with defined operating actions, an online trend can help a team investigate dryer-zone changes sooner, focus laboratory sampling where the trend moves, and avoid holding every product at an unnecessarily conservative drying margin. That supports more consistent texture, breakage control, and packaging readiness while protecting the plant&apos;s validated final-moisture target.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A useful project definition includes the noodle type, applicable product specification, normal moisture range, belt layout and coverage, strand or sheet geometry, dryer-zone configuration, cooling and packaging sequence, reference method, and intended operator or control-system response. Those facts determine whether a measurement point will provide a representative and actionable process signal.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.fao.org/input/download/standards/10658/CXS_249e.pdf">Codex CXS 249-2006, Standard for Instant Noodles</SourceLink>. Instant-noodle moisture limits and the specified oven determination method.</li>
        <li><SourceLink href="https://www.ams.usda.gov/sites/default/files/media/CID%20Noodles%2C%20Egg%2C%20Enriched.pdf">USDA AMS, Noodles, Egg, Enriched, Shelf Stable</SourceLink>. U.S. procurement specification for 13.00% maximum moisture, analytical verification, and cracked-product limits.</li>
        <li><SourceLink href="https://www.mdpi.com/2304-8158/13/2/268">Zhang et al., Foods 13 (2024), 268</SourceLink>. Moisture migration, water activity, drying conditions, and texture transformation in Chinese dried noodles.</li>
        <li><SourceLink href="https://pubmed.ncbi.nlm.nih.gov/28067599/">Ogawa and Adachi, Journal of Food Engineering 207 (2017), 12–19</SourceLink>. Evidence that drying cracks in spaghetti reduce commercial value and quality.</li>
      </ul>
    </>
  );
}

function CalciumCarbonatePolymerCompoundingArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why a dry-looking mineral still needs moisture control</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Ground and precipitated calcium carbonate are widely used mineral fillers in PVC, polyethylene, and other polymer compounds. For a high-filler formulation, moisture is not only a storage or housekeeping concern: water carried by the mineral, coating, polymer powder, or blend can become vapor at extrusion temperature. The result can be bubbles, voids, surface defects, or unstable processing rather than a visible problem at the bag-opening station.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A peer-reviewed <SourceLink href="https://doi.org/10.1016/j.powtec.2014.10.038">Powder Technology study</SourceLink> examined linear-low-density polyethylene compounds containing 45 and 55 wt.% stearic-acid-coated calcium carbonate. It found that moisture needed to be controlled through calcium-carbonate coating, polymer/mineral premixing, drying, and film generation; residual water evaporating during high-temperature processing produced macropores or holes that could cause rupture during stretching. This is strong evidence for process discipline, not a universal moisture specification: each resin, filler grade, coating system, and product must establish its own validated limit.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: the process sees a blend, not a single laboratory sample</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A lab result from a delivered bag is useful for incoming-material approval, but it may not describe the material entering the extruder hours later. Bulk solids can pick up moisture during silo storage, pneumatic or mechanical transfer, open blending, and shutdowns. The condition can also vary with particle size, surface treatment, temperature, relative humidity, and where water sits in the blend. Calcium carbonate is a fine powder with a reported specific gravity range of 2.7 to 2.95; its dust also requires practical controls during handling. <SourceLink href="https://www.osha.gov/chemicaldata/220">OSHA&apos;s calcium-carbonate record</SourceLink> lists a 15 mg/m³ 8-hour total-dust PEL and a 5 mg/m³ respirable-fraction PEL in the United States, reinforcing why the measurement installation must not add avoidable dust exposure or difficult maintenance.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Moisture is also not the only cause of extrusion defects. Filler dispersion, resin condition, stabilizer and lubricant choice, volatile contaminants, temperature profile, venting, screw design, and throughput can all affect the outcome. Treat an online moisture trend as an early process input that narrows troubleshooting and supports a documented operating response; do not use it as a substitute for compound testing or root-cause analysis.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Where moisture affects the compounding process</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Mineral drying and cooling:</strong> measure after the final drying stage or cooling section, where the value can guide dryer adjustments before product reaches storage.</li>
        <li><strong>Silo discharge or day-bin feed:</strong> observe moisture close to dosing, especially when ambient conditions or storage time can change the condition after drying.</li>
        <li><strong>Premix transfer to the extruder:</strong> trend the condition of the actual mineral/resin blend. This is useful when blend holding time or open handling creates a different risk than the delivered filler alone.</li>
        <li><strong>Pre-extrusion verification:</strong> use an online value to focus lab sampling or hold decisions before a large quantity of compound enters a high-temperature process.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The control point should match the decision. A dryer-outlet signal is appropriate for drying control, while a point immediately before compounding is more relevant to protecting the extruder. If the plant needs both answers, two well-defined measurements can be more useful than one sensor installed at a convenient but unrepresentative location.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a thin, uniform, exposed layer of calcium carbonate or premix on a conveyor, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> as a rapid surface-trend measurement. It is a practical option where a stable material presentation, controlled stand-off distance, and clean optical path can be maintained. A NIR result should be calibrated against samples from the same product stream, because surface coating, grade changes, particle-size distribution, and color can change the optical response.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a deep or variable-depth bulk stream where the question is average moisture through the material layer, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-belt or chute configuration can be a better engineering fit when a surface-only trend would not represent the bulk. Review bed-depth variation, loading compensation, metal clearances, conveying geometry, and the material&apos;s normal moisture range during the site survey. Select the method for the measurement task and material presentation, not from a nominal accuracy figure alone.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and installation considerations</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Define the reference value:</strong> agree whether the plant will compare against moisture by a validated oven, loss-on-drying, or Karl Fischer procedure. These methods can report different things when volatiles or surface-treatment components are present.</li>
        <li><strong>Time-align samples:</strong> take samples from the stream seen by the sensor and account for conveying and laboratory delay. A nearby sample point that represents a different layer or blend is not a valid calibration pair.</li>
        <li><strong>Cover normal variation:</strong> include filler grades, coating lots, moisture conditions, operating loads, and normal seasonal conditions. A model built around one dry production day is unlikely to remain representative.</li>
        <li><strong>Protect the measurement window:</strong> plan for dust deposition, vibration, access for cleaning, safe isolation, and a consistent material layer. Dust-control requirements and maintenance access belong in the application review from the beginning.</li>
        <li><strong>Commission in stages:</strong> first prove repeatable trend direction, then introduce alarm or operator guidance, and only later consider automatic drying or feed adjustments under the plant&apos;s approved quality procedures.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        ALZRO&apos;s <Link href="/industries/soda-ash-bicarbonate-calcium-carbonate" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">calcium-carbonate application page</Link> and <Link href="/industries/pvc-additives-fine-chemicals" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">PVC additives and fine-chemicals page</Link> show the relevant drying, transfer, and final-powder measurement stages. The final installation design should also document dust collection, hazardous-area requirements where applicable, product-contact constraints, and the PLC or quality action expected when the trend moves.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to evaluate</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The credible benefit of online moisture measurement is earlier visibility. It can help an operating team detect dryer drift, storage pickup, or a changed incoming condition before it becomes a large compounding run. With a validated target and clear response rules, that visibility can reduce unnecessary overdrying, focus laboratory checks on genuine excursions, and provide better traceability when a downstream extrusion or film-quality issue is investigated.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Begin an application review with the calcium-carbonate grade and coating, normal moisture range, resin and additive recipe, filler loading, dryer and storage layout, conveyor or chute geometry, reference method, dust conditions, and the exact quality or energy decision the signal must support. Those facts are what turn a moisture number into a controlled compounding variable.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://doi.org/10.1016/j.powtec.2014.10.038">Özen and Şimşek, Powder Technology 270 (2015), 320–328</SourceLink>. Calcium-carbonate moisture control from coating through high-filler polyethylene compounding and breathable-film generation.</li>
        <li><SourceLink href="https://www.osha.gov/chemicaldata/220">Occupational Safety and Health Administration, Calcium Carbonate</SourceLink>. Physical description, dust sampling context, and U.S. exposure-limit reference.</li>
        <li><SourceLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12429104/">PVC/CaCO₃ nanocomposite study, Polymer Testing (2025)</SourceLink>. Calcium-carbonate filler use in PVC and the importance of particle size, dispersion, and loading to composite performance.</li>
      </ul>
    </>
  );
}

function ViscoseStapleFiberMoistureRegainArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Moisture regain is a control variable, not just a laboratory result</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Viscose staple fiber is a regenerated-cellulose material that exchanges water with the surrounding air. That means the condition at dryer discharge can change again during cooling, conveying, bale formation, warehousing, and opening at a downstream mill. In a controlled-humidity study of textile fibers, viscose absorbed 7.4% moisture after 30 minutes at 65% relative humidity, compared with 4.7% for cotton under the same test sequence. <SourceLink href="https://www.mdpi.com/2079-6439/11/5/47">The published study</SourceLink> also found that the humidity gradient changes the uptake rate. In plant terms, a fiber stream can continue moving toward a new equilibrium after it leaves the dryer.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        This is why a purchase, dispatch, or process target needs careful wording. ASTM D1909 lists commercial moisture regains and allowances used in textile transactions, but it explicitly says those values are defined for commercial purposes rather than experimentally determined material constants. Actual equilibrium regain can differ with material history and finish content. <SourceLink href="https://store.astm.org/d1909-13r20.html">ASTM D1909</SourceLink> is therefore useful context for weight and contract discussions, not a universal dryer setpoint for every viscose grade, finish, bale package, or customer specification.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: the sensor must see representative fiber</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Loose fibers are compressible and can present an uneven, intermittently covered surface. A reading taken over gaps, a single edge of a tow, or a momentary thick clump may be real for that small area but not representative of the fiber entering the next operation. Dryer non-uniformity, web thickness, air distribution, finish application, cooling-air humidity, and conveying residence time can all add variation between a convenient mounting point and the bale press.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The number itself also needs an agreed basis. Moisture content normally relates water mass to the as-received mass, while moisture regain relates water mass to dry mass; they are not numerically interchangeable. For reference testing, ASTM D2654 covers moisture content, pickup, equilibrium moisture, and regain in textiles. Its routine in-plant oven procedure uses ambient air heated to 105°C, and it cautions that when the evaporated loss is not known to be entirely water, the technically correct result is “volatiles loss.” <SourceLink href="https://store.astm.org/d2654-22.html">That distinction in ASTM D2654</SourceLink> is particularly relevant when a fiber finish or another volatile component is present.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Where moisture affects the viscose-fiber process</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Dryer outlet:</strong> use a rapid trend to identify a change in water removal while drying conditions can still be adjusted.</li>
        <li><strong>Cooling and conditioning:</strong> watch for regain or uneven cooling before fiber is compacted into bales, especially where ambient air conditions change by shift or season.</li>
        <li><strong>Before bale formation:</strong> verify the condition of the material that determines bale mass, package consistency, and the starting state for downstream opening or blending.</li>
        <li><strong>At bale release:</strong> use online data to target reference samples and investigate exceptions; it should complement, not replace, the approved release test.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The intended decision should determine the point. A dryer-outlet instrument supports thermal-process control; a point after cooling and conditioning is more relevant to bale quality. If the plant needs both answers, two clearly defined measurements may be more useful than one convenient installation. ISO 139:2005, reconfirmed in 2025, defines the standard atmosphere used for conditioning and testing textiles, which reinforces the need to record the environmental conditions around any reference test. <SourceLink href="https://www.iso.org/standard/35179.html">ISO 139:2005</SourceLink> does not turn that test atmosphere into an operating target for a production line.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where fibers travel as a stable, evenly presented web or layer, a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can be evaluated for fast surface-trend measurement. The application review should confirm consistent stand-off distance, usable field of view, web coverage, vibration, fiber fly, lighting, and access for cleaning the optical window. NIR is most useful when the exposed fiber surface is representative of the control decision; it should not be assumed to describe a deep, compacted bale.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        If the control question is average moisture through a dense, variable-depth stream, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link> for the actual conveyor or chute geometry. Method selection should start with fiber presentation and sampling representativeness, not a generic accuracy comparison. The <Link href="/industries/viscose-staple-fiber" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">ALZRO viscose staple-fiber application page</Link> shows the practical sequence from fiber drying through cooling, transfer, and bale release.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and commissioning: make the online signal traceable</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Define the reference method and basis:</strong> document moisture content, regain, or volatiles loss; state the calculation basis, conditioning rules, sample preparation, and accepted laboratory method.</li>
        <li><strong>Sample the same material stream:</strong> time-align samples with the sensor location and account for transport delay. A bale-core sample cannot automatically validate a dryer-outlet reading.</li>
        <li><strong>Cover operating variation:</strong> include fiber denier and cut length, finish level, line speed, dryer settings, web mass, cooling conditions, and normal seasonal humidity changes.</li>
        <li><strong>Maintain the measuring environment:</strong> plan cleaning and inspection for fiber fly, window fouling, vibration, and changing material presentation before using the signal for alarms or control.</li>
        <li><strong>Commission in stages:</strong> first demonstrate trend direction and repeatability, then introduce operator response rules; consider automatic adjustment only after performance is proven across normal production changes.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to evaluate</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Online moisture visibility cannot set a customer specification, prove a contractual commercial allowance, or replace controlled conditioning and laboratory verification. Its credible value is earlier detection of dryer drift and post-dryer regain. With a validated operating window, clear response rules, and representative sampling, the trend can help teams avoid using an unnecessarily conservative drying margin, focus lab checks on meaningful excursions, and better document the condition of fiber approaching bale release.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A sound project definition includes the viscose grade, denier and cut length, finish chemistry, normal moisture range, dryer and cooling arrangement, conveyor coverage, fiber depth, local humidity, reference method, sample-point layout, and the action expected when the signal moves. Those details determine whether the online value becomes an actionable control input rather than another isolated number on the screen.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://store.astm.org/d1909-13r20.html">ASTM D1909-13(2020), Standard Tables of Commercial Moisture Regains and Commercial Allowances for Textile Fibers</SourceLink>. Scope, commercial-weight purpose, and limits of commercial-regain values.</li>
        <li><SourceLink href="https://store.astm.org/d2654-22.html">ASTM D2654-22, Standard Test Methods for Moisture in Textiles</SourceLink>. Moisture metrics, routine in-plant oven procedure, and the distinction between moisture and volatiles loss.</li>
        <li><SourceLink href="https://www.iso.org/standard/35179.html">ISO 139:2005, Textiles — Standard atmospheres for conditioning and testing</SourceLink>. Current standard-atmosphere reference for textile conditioning and testing.</li>
        <li><SourceLink href="https://www.mdpi.com/2079-6439/11/5/47">Khan et al., Fibers 11 (2023), 47</SourceLink>. Dynamic humidity response and reported 30-minute moisture uptake for viscose, wool, cotton, and polyester fabrics.</li>
      </ul>
    </>
  );
}

function CeramicPressFeedMoistureArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Press-feed moisture is a forming variable, not only a dryer result</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Spray drying turns a ceramic slip into flowable granules, but the drying stage is not the end of moisture control. The powder still has to cool, move through collection equipment, equalize in storage, flow through hoppers, fill a die, and compact into a green body. For porcelain stoneware, published process descriptions commonly place atomized-powder moisture around 5% to 7% before pressing. That is useful context, not a universal setpoint: the right window depends on body composition, binder system, granule-size distribution, press recipe, tile format, and the plant&apos;s own quality specification. <SourceLink href="https://www.sciencedirect.com/science/article/pii/S0032591023008112">A 2023 Powder Technology study</SourceLink> associates the 5% to 7% range with industrial porcelain-stoneware processing and notes that uneven powder preparation or moisture distribution can lead to density variation and dimensional distortion.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The practical objective is therefore not simply to make the average number look right at the dryer outlet. It is to deliver a representative, stable powder condition to the press. A granule stream that is still redistributing moisture or segregating by size can present a different condition at press feed than the value recorded at collection. That gap is where an online trend, correctly installed and validated, becomes useful.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: averages can conceal granule-to-granule variation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Ceramic powder is a bulk solid, not a uniform liquid. Granule size, moisture, temperature, shape, fines content, and storage history can all vary at the same time. A laboratory sample can confirm a batch value, but a single grab sample may not reveal whether fine and coarse fractions carry different moisture or whether the powder has reached a stable state after spray drying.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        This is not merely theoretical. A 2024 industrial-data model for porcelain stoneware reported an initial 3.19 percentage-point moisture difference between coarse and fine granules after spray drying. In that study, the difference reduced to 1.62 percentage points after 24 hours of silo storage and 0.88 after 48 hours; the authors concluded that at least 24 hours of storage was required for temperature and moisture stabilization in the investigated process. <SourceLink href="https://tore.tuhh.de/entities/publication/1b6fe6f9-ff96-4983-90e8-d4ef6921ef0e">The published record and abstract</SourceLink> are valuable commissioning context, but they do not prescribe a universal holding time for every ceramic body, silo, climate, or production schedule.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Where moisture variation shows up in the process</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Spray-dryer discharge:</strong> identify a change in evaporation or feed condition early, while operators can investigate atomization, inlet/outlet conditions, or slurry consistency.</li>
        <li><strong>Silo inlet and residence:</strong> distinguish fresh powder from material that has had time to cool and equalize; track whether a change coincides with a fill sequence or residence-time change.</li>
        <li><strong>Silo outlet or transfer conveyor:</strong> measure the material that is actually approaching the press, while watching for segregation, rat-holing, or non-representative stream geometry.</li>
        <li><strong>Press hopper:</strong> use a final trend point when the control decision is die filling and green-body consistency rather than dryer performance alone.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Powder rheology matters alongside moisture. A Journal of the European Ceramic Society study of twenty industrial spray-dried powders found that flow behavior reflects granule characteristics and that coarser, irregular agglomerates can influence flow and early compaction. <SourceLink href="https://www.sciencedirect.com/science/article/pii/S0955221918302541">Its results</SourceLink> are a useful reminder that moisture is an important process signal, but not the only explanation for a filling or density problem.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For an exposed, reasonably even layer of ceramic powder on a conveyor, a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can be considered for rapid surface-trend measurement. It is most defensible where the top surface is consistently covered, the stand-off distance is controlled, and the surface is representative of the operating decision. The site review should confirm layer thickness, belt speed, vibration, dust, product temperature, window-cleaning access, and the effect of exposed belt or changing background.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the control question is total moisture through a deeper or variable powder bed, review a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link> for the actual conveyor or chute configuration. It can be a better fit when bed depth varies and the measurement must represent the bulk layer rather than only its surface. The <Link href="/industries/ceramics-mineral-powders" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">ceramics and mineral powders application page</Link> outlines typical points from dryer discharge through powder collection and press feed. Instrument selection should follow material presentation and the action the signal must support, rather than a generic accuracy comparison.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and installation: make the trend representative</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Define the reference method:</strong> document the approved oven, moisture balance, or other laboratory method; state whether results are on a wet or dry basis and keep that basis consistent.</li>
        <li><strong>Time-align samples:</strong> collect representative samples at the same location as the sensor and account for transport delay from dryer, silo, and conveyor. A press-hopper sample cannot automatically validate a dryer-outlet reading.</li>
        <li><strong>Cover normal production variation:</strong> include body recipes, color bodies, recycled material, granule distribution, temperature, line rate, normal moisture range, and changes in silo residence time.</li>
        <li><strong>Control the presentation:</strong> install over a stable, full stream where possible. Verify belt exposure, layer profile, buildup, vibration, dust, and any condition that changes what the sensor sees.</li>
        <li><strong>Commission in stages:</strong> first demonstrate repeatable trend direction against reference samples; then define alarms and operator response. Consider automatic adjustment only after performance is proven across normal recipes and operating conditions.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        NIST&apos;s review of advanced-ceramic powder characterization identifies moisture content, binder content, bulk density, flow rate, green-body strength, and particle dispersion as related characterization concerns. <SourceLink href="https://www.nist.gov/publications/assessment-powder-characterization-methods-advanced-ceramics">That NIST publication</SourceLink> supports a broader commissioning practice: when press performance moves, investigate the powder system rather than attributing every excursion to moisture alone.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to evaluate</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Online moisture measurement does not replace laboratory release testing or solve a powder-rheology problem by itself. Its credible value is earlier visibility: operators can see dryer drift, changes after silo handling, or a press-feed shift before relying on delayed sampling. With a validated target window and clear response rules, the data can help teams avoid unnecessary drying margin, direct reference checks toward real excursions, and build a stronger link between powder condition, press response, and green-body consistency.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A useful application review records the body composition, normal moisture range, granule-size distribution, powder temperature, dust conditions, belt or chute geometry, layer thickness, silo arrangement and residence time, reference method, sample-point layout, and intended response to a signal change. Those details turn an online number into a decision-ready process measurement.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.sciencedirect.com/science/article/pii/S0032591023008112">Santos et al., Powder Technology 424 (2023), “Moisture sorption isotherm and effective diffusion coefficient of porcelain stoneware spray-dried powder”</SourceLink>. Industrial processing context, 5% to 7% atomized-powder moisture, and risks from uneven powder preparation.</li>
        <li><SourceLink href="https://tore.tuhh.de/entities/publication/1b6fe6f9-ff96-4983-90e8-d4ef6921ef0e">Santos et al., Powder Technology 444 (2024), “Phenomenological model of moisture redistribution in porcelain stoneware spray-dried powder stored in silo”</SourceLink>. Industrial silo stabilization and measured coarse/fine moisture-difference data.</li>
        <li><SourceLink href="https://www.sciencedirect.com/science/article/pii/S0955221918302541">Zanelli et al., Journal of the European Ceramic Society 39 (2019), “Characteristics and rheological behaviour of spray-dried powders for porcelain stoneware slabs”</SourceLink>. Granule characteristics, flowability, and early compaction context.</li>
        <li><SourceLink href="https://www.nist.gov/publications/assessment-powder-characterization-methods-advanced-ceramics">NIST, “Assessment of Powder Characterization Methods for Advanced Ceramics”</SourceLink>. Related powder-characterization parameters for advanced-ceramics process evaluation.</li>
      </ul>
    </>
  );
}

function GypsumCalcinationMoistureArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">The first control decision: which water is being measured?</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Gypsum processing has a measurement problem that is easy to oversimplify. Material arriving from a mine, a scrubber, or a filter can carry <strong>free water</strong> on and between particles. The gypsum mineral itself also carries <strong>water of crystallization</strong>. These are not interchangeable process variables. A dryer, dewatering step, or stockpile-control point is usually concerned with free water; a calciner is deliberately changing the mineral&apos;s hydration state.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The distinction is substantial, not academic. Pure gypsum is calcium sulfate dihydrate (CaSO<sub>4</sub>·2H<sub>2</sub>O), with 20.9% water by mass according to the <SourceLink href="https://pubs.usgs.gov/bul/0223/report.pdf">U.S. Geological Survey&apos;s gypsum reference</SourceLink>. The EPA&apos;s gypsum-manufacturing background document describes calcination for plaster and wallboard as removing three quarters of that chemically bound water to form hemihydrate (stucco). For pure gypsum, that reaction corresponds to about 15.7% of the incoming mineral mass before any free water is considered. In production, impurities, synthetic-gypsum source, particle size, and the actual phase mix mean that this calculation is context—not a plant setpoint.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Why a single “moisture” number can mislead</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        If a raw-gypsum measurement rises, the cause may be wetter filter cake, a change in stockpile exposure, a feed-source shift, or a different particle-size distribution. At calciner discharge, a changing signal can instead indicate a change in residual free water, hydration state, temperature, fines, or the material background seen by the sensor. Treating all of those changes as one generic percent moisture risks adjusting fuel rate, feed rate, or drying time for the wrong reason.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        This is why gypsum projects should start with an agreed measurand. Examples include “free water in filter cake before calcination,” “total instrument response correlated to the plant&apos;s approved incoming-material method,” or “a validated post-calciner quality trend.” The laboratory method, sample temperature, sampling location, and reporting basis must be written down before an online value is placed in a control loop. ASTM maintains <SourceLink href="https://store.astm.org/c0471m-20a.html">C471M, Standard Test Methods for Chemical Analysis of Gypsum and Gypsum Products</SourceLink>, including moisture-balance analysis; plants should use the applicable revision and their own product specification to define the reference method.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Match the method to material presentation and the operating decision. On an exposed, reasonably even layer of cooled gypsum rock, powder, or filter-cake material, an <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can provide fast non-contact trend data where a clean optical path and stable stand-off distance are practical. It is most useful when calibrated to representative samples of the same raw material and used to identify feed changes early.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a deep, dense, or variable bed on a conveyor, a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link> deserves evaluation because it is designed to measure through the material layer and can use load compensation. That does not remove the gypsum-specific calibration task: phase chemistry and the plant&apos;s chosen laboratory definition still govern what the displayed value means. Instrument selection should follow the control question, not a preference for a particular sensing technology.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A practical two-point strategy is often more informative than one sensor. Measure incoming free-water variation before the thermal process, then use a separate, validated trend at a later point to observe the condition delivered to grinding, storage, or board/plaster mixing. The <Link href="/industries/ceramics-mineral-powders" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">ceramics and mineral-powders application page</Link> outlines the same general principle: place measurement where the signal can support a real operating decision rather than where it is simply convenient to mount a device.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation points and conditions to review</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>After dewatering, before calcination:</strong> quantify feed variability so operators can separate wet-cake changes from calciner performance.</li>
        <li><strong>After drying but before grinding or a hot calciner:</strong> use only if temperature, dust, access, and material presentation permit a stable installation and safe maintenance.</li>
        <li><strong>At cooled calcined-product transfer:</strong> trend the material that will enter storage, blending, or the board/plaster process; do not assume it is a direct phase-analysis result.</li>
        <li><strong>At silo discharge or mixer feed:</strong> look for moisture pickup, segregation, or storage effects that a discharge measurement upstream may not show.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Complete the site survey with belt coverage, bed depth, particle-size range, background material, material temperature, dust loading, vibration, optical-window cleaning access, electrical classification, and sample-collection safety. For a microwave installation, also document belt geometry and the full range of material loading. For NIR, document the usual material surface, viewing angle, stand-off distance, and any risk of deposits on the window.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and commissioning: create a value operators can trust</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Build the calibration from samples taken from the exact stream and time window seen by the sensor. Cover normal wet and dry conditions as well as source changes, particle-size shifts, and realistic temperature variation. Preserve the time stamp, conveyor travel time, laboratory method, and material identifier for every paired sample. A sample from a nearby bin or a later shift cannot validate an online reading from a moving process stream.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        During commissioning, first prove trend direction and repeatability before enabling automatic control. Review online-versus-lab residuals by feed source and operating state; if a phase change or source change creates a bias, treat it as a model-management issue rather than averaging it away. A 2023 industrial-calciner study in the <SourceLink href="https://www.scielo.org.za/scielo.php?pid=S2225-62532023001000005&amp;script=sci_arttext">Journal of the Southern African Institute of Mining and Metallurgy</SourceLink> likewise evaluated gypsum quality against phase analysis, reinforcing that a process quality indicator needs a defined relationship to material phase—not merely a convenient sensor signal.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to evaluate</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Online measurement does not replace chemical or phase analysis, but it can shorten the time between a feed disturbance and an operator response. With disciplined sampling and response rules, a plant can distinguish incoming wetness from thermal-process drift sooner, target laboratory checks at real excursions, and reduce the temptation to carry an unnecessarily conservative drying margin. Those are operational opportunities to validate with site data, not universal savings claims.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a gypsum application review, provide the source and form of gypsum, free-water range, phase target, product route, particle-size distribution, temperature, conveyor or chute geometry, dust conditions, laboratory method, and the decision to be made from the online signal. This converts “measure moisture” into a clear and testable control objective.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://pubs.usgs.gov/bul/0223/report.pdf">U.S. Geological Survey, Bulletin 223: Geology, Technology, and Statistics of Gypsum</SourceLink>. Gypsum composition and the 20.9% water-of-crystallization value for pure gypsum.</li>
        <li><SourceLink href="https://www.epa.gov/air-emissions-factors-and-quantification/ap-42-fifth-edition-volume-i-chapter-11-mineral-products-0">U.S. EPA AP-42, Chapter 11.16: Gypsum Manufacturing</SourceLink>. Official gypsum-manufacturing reference and supporting background documentation for calcination.</li>
        <li><SourceLink href="https://store.astm.org/c0471m-20a.html">ASTM C471M, Standard Test Methods for Chemical Analysis of Gypsum and Gypsum Products</SourceLink>. Laboratory-method framework; confirm the applicable licensed revision for production use.</li>
        <li><SourceLink href="https://www.scielo.org.za/scielo.php?pid=S2225-62532023001000005&amp;script=sci_arttext">Van der Walt et al. (2023), Real-time gypsum quality estimation in an industrial calciner</SourceLink>. Industrial-calciner quality estimation and phase-analysis context.</li>
      </ul>
    </>
  );
}

function PrecipitatedSilicaMoistureRubberCompoundingArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why this moisture value belongs in the compounding conversation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Precipitated silica is valued as a reinforcing filler, particularly where a silica–silane system is used to improve compatibility with a rubber matrix. Its surface is hydrophilic and carries silanol groups, so it can adsorb water; that water is not simply an incidental shipping variable. A peer-reviewed review in <SourceLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8471480/">Materials</SourceLink> explains that adsorbed water affects the ionization of surface hydroxyl groups and can influence cure characteristics and silica–elastomer interactions. For a plant, the practical implication is straightforward: changes in silica moisture should be visible before they become unexplained variation in the mixer.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Moisture is also not a reason to pursue a universally lowest possible reading. In silica–silane systems, water participates in hydrolysis and condensation reactions, while too much or too little water can change processing behavior. A University of Twente tire-rubber study reported that ethanol formation increased as silica moisture increased in its test formulation, with no further acceleration above 7% moisture. <SourceLink href="https://research.utwente.nl/files/6052776/thesis_E_Cichomski.pdf">That 7% observation</SourceLink> is an experimental result—not a production setpoint. Grade chemistry, silane type and dose, mixing temperature, sequence, residence time, and the customer&apos;s compound recipe all matter.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Define the reference value before calibrating an online signal</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Avoid using “moisture” as a shorthand without an agreed laboratory definition. ASTM D6738 is specifically titled <em>Standard Test Method for Precipitated Silica—Volatile Content</em>, while ISO 5794-1:2022 specifies non-rubber tests for precipitated hydrated silica used as a rubber compounding ingredient. Use the site&apos;s approved method and reporting convention as the calibration reference; do not assume an online value, a loss-on-drying result, and a supplier certificate are interchangeable without checking sample preparation and conditions.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Record the material grade, lot, storage duration, sample location, sample container, laboratory method, result basis, and the time the sample represented. A sample that gains or loses water after collection cannot fairly validate a sensor looking at a moving stream. This discipline also separates genuine feed variation from a change caused by packaging, warehouse humidity, or delayed sampling.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Measurement challenge: the bag, hopper, and mixer do not see the same material</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A receiving inspection can confirm the condition of a delivery, but it does not necessarily describe material at the weigh feeder hours or days later. Transfers can introduce segregation, fines, compaction, and non-uniform exposure to air. In a dense chute or a deep conveyor layer, a surface observation may not represent the average moisture entering the mixer. In a thin, even stream after conditioning, a rapid surface trend may be exactly the information operators need.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Start with the decision: is the plant protecting a silica dryer endpoint, verifying a conditioned filler before storage, identifying moisture pickup at silo discharge, or normalizing a batch recipe? The right control point is usually close to the decision it supports. ALZRO&apos;s <Link href="/industries/rubber-additives" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">rubber-additives application page</Link> provides related material-handling context for continuous moisture monitoring.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where cooled silica is presented as a stable, exposed and reasonably even layer, a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can be evaluated for fast trend feedback after drying, during transfer, or before dosing. Verify a clean optical path, stable stand-off distance, representative coverage, temperature effects, dust control, and access for window cleaning. NIR is most useful when the measurement question concerns the surface presented to the sensor and the online result is calibrated against samples from that same stream.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a deep, dense, or changing material bed where the control question is bulk moisture, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-belt or chute arrangement may better represent the moving layer; document the full loading range and belt or chute geometry during application review. The choice is about material presentation and the required decision—not about declaring one technology inherently more accurate.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation and commissioning checklist</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Locate the point deliberately:</strong> place it after the moisture-changing operation and before the mixer, silo, or dosing decision the signal is meant to support.</li>
        <li><strong>Document material presentation:</strong> capture particle and pellet form, layer depth, belt speed, feed rate, segregation risk, temperature, dust, vibration, and electrical-area classification.</li>
        <li><strong>Time-align validation samples:</strong> account for conveyor travel and sample handling so each laboratory value corresponds to the material observed online.</li>
        <li><strong>Calibrate across normal variation:</strong> include expected grades, lots, storage conditions, moisture range, and physical forms. Review residuals by grade rather than hiding a grade-specific bias in a single average.</li>
        <li><strong>Commission in stages:</strong> prove repeatability and trend direction first; then add operator alarms, dryer guidance, or recipe actions only after the signal performs through normal shifts.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to evaluate</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Continuous data cannot certify rubber-compound quality, replace rheology or cure testing, or determine the correct silane formulation. Its credible value is earlier detection of a changing filler stream. With defined response rules, a team can target laboratory checks at excursions, distinguish dryer behavior from storage pickup, keep feed consistency visible to mixing, and avoid carrying an unverified drying margin. Validate any reduction in energy, scrap, or mixing variability with the plant&apos;s own before-and-after data rather than applying a generic savings claim.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A useful project brief includes silica grade and physical form, normal volatile-content range, storage and transfer layout, dryer and cooling conditions, expected process-temperature range, available mounting locations, reference method, sampling plan, dust and area-classification requirements, and the exact decision to be made from the online value. These details turn a percentage into a useful compounding-control input.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/08/20/82049.html?browse=tc">ISO 5794-1:2022, Rubber compounding ingredients — Silica, precipitated, hydrated — Part 1: Non-rubber tests</SourceLink>. Official scope for characterization tests on precipitated hydrated silica used in rubber compounding.</li>
        <li><SourceLink href="https://store.astm.org/d6738-15r19.html">ASTM D6738, Standard Test Method for Precipitated Silica—Volatile Content</SourceLink>. Laboratory reference-method context; confirm the licensed revision used by the plant.</li>
        <li><SourceLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8471480/">Kozakiewicz et al. (2021), Materials</SourceLink>. Peer-reviewed discussion of silica surface hydrophilicity, adsorbed water, and effects on rubber-compound interactions.</li>
        <li><SourceLink href="https://research.utwente.nl/files/6052776/thesis_E_Cichomski.pdf">Cichomski (2002), Silica-Silane Reinforced Passenger Car Tire</SourceLink>. Experimental silica-moisture and silanization-rate context; formulation-specific findings should not be translated into a universal target.</li>
      </ul>
    </>
  );
}

function WheatTemperingMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Tempering is a moisture-and-time process, not simply water addition</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Before roller milling, wheat is conditioned by adding water and holding the grain so that moisture can redistribute within each kernel. The objective is not a universal number on a moisture display. It is a grain condition that supports the mill&apos;s intended separation of bran and endosperm for the specific wheat class, grist, equipment, flour specification, and operating rate. In a USDA Agricultural Research Service study of three soft-red-winter cultivars, tempered-wheat moisture was the most critical factor among the tempering conditions evaluated; wheat tempered to 15% gave lower flour yield than wheat tempered to 12%, but the higher-moisture treatment produced flour with lower ash and polyphenol oxidase activity. <SourceLink href="https://www.ars.usda.gov/research/publications/publication/?seqNo115=227943">The USDA publication summary</SourceLink> is a useful reminder that the process trade-off must be validated for the mill&apos;s own wheat and quality goals.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Time matters as much as the calculated addition. USDA&apos;s Soft Wheat Quality Laboratory estimates whole-kernel moisture with NIR, tempers its laboratory samples to 15%, and holds them at room temperature for at least 24 hours to allow moisture equilibration before milling. <SourceLink href="https://www.ars.usda.gov/midwest-area/wooster-oh/corn-soybean-and-wheat-quality-research/docs/soft-wheat-quality-laboratory-materials-and-methods/">Its published milling method</SourceLink> describes a controlled laboratory procedure, not a production setpoint. It does, however, make the underlying control logic clear: a reading immediately after water addition is not necessarily the condition presented to the first break roll.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Why the target moves with wheat class and milling objective</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Target moisture and tempering time are specific to wheat type and milling method. Grain Research Canada&apos;s published quality-evaluation procedure, for example, uses 14.5% for Canada Western Soft White, 15.5% for Canada Western Red Winter, 16.0% for Canada Western Prairie Spring and Amber Durum, and 16.4% for several hard-wheat classes. It also reports a two-stage procedure for samples below 10% initial moisture and typically uses at least 18 hours of tempering. <SourceLink href="https://grainscanada.gc.ca/en/grain-research/scientific-reports/milling-evaluation/">Those documented class-specific conditions</SourceLink> demonstrate why a mill should not copy a target from another grist without validation.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Incoming moisture, kernel hardness and vitreousness, grain temperature, water distribution, rest-bin residence time, wheat blend, and final flour requirements can all shift the useful operating window. A peer-reviewed Journal of Cereal Science study likewise found that tempering moisture affected grinding energy, middlings and flour particle-size distribution, protein content, and dough-mixing behavior for the hard and medium-hard wheat tested. <SourceLink href="https://doi.org/10.1016/j.jcs.2016.04.007">The study&apos;s abstract</SourceLink> supports a cautious engineering conclusion: control moisture tightly, but establish the target from the product and mill response rather than from a generic benchmark.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: an average sample can conceal a changing grist</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A single intake sample may be useful for receiving, but it may not represent the moving blend that reaches dampening several hours later. Changes in supplier lot, weather, cleaning losses, blending, flow rate, and water-meter performance can all affect the moisture result seen by the mill. There is also a difference between average moisture and distribution: a stable average can hide short excursions that complicate water-addition control or leave unevenly conditioned grain entering the rest bins.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Define the value before choosing the hardware. Is the required signal incoming whole-wheat moisture, calculated water-addition verification, conditioned-wheat moisture after the rest bin, or a trend at first break? The answer determines the best location and response time. For formal reference work, USDA Agricultural Marketing Service identifies the air oven as its reference method for moisture in grains and oilseeds and explains that its reference laboratories support the calibration of rapid inspection instruments. <SourceLink href="https://www.ams.usda.gov/services/fgis/standardization/reference-methods">USDA AMS reference-method guidance</SourceLink> is a sound starting point for defining the plant&apos;s laboratory comparator.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a cleaned, evenly distributed stream of whole wheat where rapid feedback on an exposed surface is the goal, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link>. It can be a practical candidate upstream of water addition or downstream of a rest bin when the optical path is clear, stand-off distance is stable, and the flow presents a representative layer. The application review should include dust control, vibration, grain depth, belt coverage, grain temperature, windows or optics cleaning, and the expected blend range.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the control question is the average moisture through a deep or variable bulk layer, a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link> is worth assessing. A through-layer installation and load compensation are relevant when material depth changes enough that a surface indication could be misleading. The choice is not NIR versus microwave in the abstract; it follows material presentation, installation geometry, and the decision the mill needs to make. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">measurement-technology overview</Link> provides the general comparison.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation and calibration considerations</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Measure at a representative stream:</strong> avoid a chute edge, a partially covered belt, or a point immediately after an unblended water spray. Document belt loading, grain depth, segregation, dust, metal clearances, and the distance to the control action.</li>
        <li><strong>Use time-aligned samples:</strong> collect and seal samples from the exact material stream that the instrument observed. Account for conveyor and rest-bin residence time before comparing online and laboratory values.</li>
        <li><strong>Cover the real grist:</strong> calibrate and verify across expected wheat classes, crop years, incoming-moisture range, temperature, and blend ratios. Recheck after a material or reference-method change.</li>
        <li><strong>Separate water-addition accuracy from equilibration:</strong> a correct water-flow total does not prove even kernel conditioning. Track pre-dampening moisture, water flow, grain flow, rest time, and a post-tempering verification point together.</li>
        <li><strong>Commission in stages:</strong> first prove repeatable trend direction against the approved laboratory method, then use the result for operator guidance or bounded water trimming. Expand automation only after it remains reliable through normal production variation.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Process, quality, and energy benefits to evaluate</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Online moisture data does not replace wheat grading, flour ash testing, starch-damage testing, sieve analysis, or end-use quality checks. Its credible value is earlier visibility of a variable that affects the way grain behaves in the mill. With a validated target and response plan, the operating team can detect a changing intake blend sooner, verify whether calculated water addition is producing the intended condition, reduce reliance on delayed manual checks, and investigate quality deviations with time-stamped process evidence.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The energy case should also be measured, not assumed. Better visibility may help avoid operating with an unnecessarily wide conditioning margin or reworking a drifting process, but any improvement in milling energy, yield, or flour quality must be quantified from the mill&apos;s own production data. For wider food-process moisture applications, see ALZRO&apos;s <Link href="/industries/grain-noodle-processing" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">grain and noodle processing page</Link>.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.ars.usda.gov/research/publications/publication/?seqNo115=227943">USDA ARS, “Effect of Tempering Condition on Milling Performance and Flour Functionality” (2009)</SourceLink>. Cultivar-specific results showing tempered-wheat moisture as the most critical evaluated condition and the yield/quality trade-off in the tested soft-red-winter wheats.</li>
        <li><SourceLink href="https://www.ars.usda.gov/midwest-area/wooster-oh/corn-soybean-and-wheat-quality-research/docs/soft-wheat-quality-laboratory-materials-and-methods/">USDA ARS Soft Wheat Quality Laboratory, Materials and Methods</SourceLink>. Published NIR estimation, 15% tempering, and 24-hour laboratory equilibration procedure.</li>
        <li><SourceLink href="https://grainscanada.gc.ca/en/grain-research/scientific-reports/milling-evaluation/">Grain Research Canada, “Milling for quality evaluation of new wheat lines”</SourceLink>. Class-specific target moistures, two-stage procedure for low-moisture wheat, and published tempering-time context.</li>
        <li><SourceLink href="https://www.ams.usda.gov/services/fgis/standardization/reference-methods">USDA AMS, Reference Methods</SourceLink>. Air-oven moisture reference-method context for grain and oilseed measurements.</li>
        <li><SourceLink href="https://doi.org/10.1016/j.jcs.2016.04.007">Warechowska et al. (2016), Journal of Cereal Science</SourceLink>. Peer-reviewed evidence that tempering moisture affects milling energy, particle-size distribution, and dough-related properties in the wheat tested.</li>
      </ul>
    </>
  );
}

function WoodChipBoilerFuelMoistureArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Start by defining moisture on the right basis</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Wood-chip fuel is bought, stored, conveyed, and fired as an as-received bulk material, so its moisture definition must be unambiguous. ISO 18134-1:2022 specifies that the as-received moisture content of solid biofuels is reported on a <strong>wet basis</strong>: water mass divided by the total mass of the test sample. <SourceLink href="https://www.iso.org/standard/83191.html?browse=tc">The ISO reference-method summary</SourceLink> also identifies oven drying as the method to use when high precision is needed.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Wet-basis and dry-basis results are both useful, but they are not the same number. A one-tonne as-received chip sample at 40% wet-basis moisture contains 0.4 tonne of water and 0.6 tonne of dry solids; expressed on a dry basis, that is 66.7% moisture. The calculation is simple, but a wet/dry-basis mix-up can create a false alarm, a misleading purchase comparison, or the wrong dryer and boiler response. Put the basis in the PLC tag, laboratory report, trend screen, and supplier specification—not only in a commissioning spreadsheet.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The process impact: water changes the fuel delivered to the boiler</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Water has to be heated and evaporated before combustible dry matter can release useful heat. Forest Research notes that high-moisture biomass has lower net energy density by mass and by volume, and that water in a combustion system can reduce combustion temperature below its optimum. The same source links off-spec fuel to incomplete combustion, condensable deposits, particulate emissions, corrosion, and operational problems. <SourceLink href="https://www.forestresearch.gov.uk/tools-and-resources/fthr/biomass-energy-resources/fuel/woodfuel-production-and-supply/woodfuel-processing/effect-of-moisture-content/">Its moisture-content guidance</SourceLink> is a useful reminder that an online value should support combustion management, not simply fuel accounting.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        There is no universal moisture target. Boiler design, fuel species mix, chip-size distribution, ash, storage arrangement, feed system, emissions controls, and operating load all matter. Forest Research reports that freshly harvested wood commonly contains about 50% to 60% moisture on a wet basis, while many wood-chip boilers are designed around roughly 30% to 35%; it also notes that some systems are engineered for greener fuel. <SourceLink href="https://www.forestresearch.gov.uk/tools-and-resources/fthr/biomass-energy-resources/fuel/woodfuel-production-and-supply/woodfuel-processing/">That operating context</SourceLink> is not a setpoint—use the boiler supplier&apos;s fuel specification and site operating data to establish the permitted range.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: a stockpile average is not a conveyor measurement</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Chip moisture can shift with tree species, harvesting season, rainfall, drainage, pile age, air flow, chip geometry, and re-wetting during open storage. A grab sample near the top of a pile may be useful for an incoming-fuel check but may not describe the material on the live-floor discharge several hours later. In a moving stream, chip size, fines, bed depth, segregation, and changing belt coverage can all affect how representative a local reading is.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Separate the questions before selecting an instrument: Is the aim to verify delivered fuel, stabilize a dryer outlet, blend wet and dry chips, anticipate boiler heat-input variation, or investigate a storage problem? A sensor position that is useful for dryer control may be too early for firing control; a point just before the boiler may be better for feed-forward action but cannot explain where the moisture change originated. For a wood-materials process perspective, see ALZRO&apos;s <Link href="/industries/wood-fiber-board-materials" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">wood fiber and board-materials application page</Link>.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a deep, variable-depth layer of wood chips on a conveyor, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-belt or chute arrangement is designed to evaluate the material layer rather than only an exposed surface, and load compensation should be reviewed where bed depth changes. It is a sensible starting point when the control decision needs a bulk-stream value close to dryer discharge, fuel blending, or boiler feed.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where chips or fines form a stable, evenly presented, exposed layer and the need is rapid surface-trend feedback, a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can also be evaluated. It needs a clear optical path, stable stand-off distance, representative coverage, and a practical cleaning plan. NIR and microwave are not interchangeable: choose the method for the material presentation and control question, then compare it with the plant&apos;s approved reference method. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">measurement-technology overview</Link> explains the general distinction between surface-oriented optical measurement and through-layer microwave measurement.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation, calibration, and control-loop considerations</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Choose a representative point:</strong> document the conveyor width, bed-depth range, chip-size distribution, fines level, metal clearance, belt construction, and any material segregation before selecting a location.</li>
        <li><strong>Define the reference method:</strong> use the plant&apos;s approved oven method and report wet basis consistently. ISO 18134-1:2022 is a useful reference-method framework for solid biofuels; follow the applicable site and contractual procedure.</li>
        <li><strong>Time-align samples:</strong> pair the laboratory result with the same moving material observed by the instrument. Account for conveyor travel, sample preparation, and lab turnaround rather than matching a later result to an earlier online value.</li>
        <li><strong>Cover normal fuel variation:</strong> calibrate across the expected species mix, moisture range, chip sizes, loading levels, and seasonal conditions. A model built only with dry, uniform material will not describe wet, mixed deliveries reliably.</li>
        <li><strong>Commission in stages:</strong> prove direction and repeatability first, then introduce operator guidance or blending/dryer actions. Consider automated boiler feed-forward only after the signal performs reliably through normal operating variation.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to evaluate</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Continuous moisture data cannot replace a boiler&apos;s fuel specification, combustion analysis, safety system, or laboratory acceptance test. Its credible value is earlier visibility of a changing fuel stream. With a defined wet-basis reference and clear operating response, a team can identify wetter deliveries or storage effects sooner, target laboratory checks at genuine excursions, improve fuel-blending decisions, and avoid running a dryer with an unnecessarily conservative margin. Quantify any energy, emissions, or availability improvement from the plant&apos;s own before-and-after operating data rather than assuming a universal savings figure.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A useful application review records fuel type and origin, normal moisture range and basis, boiler fuel specification, conveyor or chute geometry, material depth, chip and fines distribution, storage conditions, dust and fire-safety arrangements, reference method, sample-point layout, and the exact decision expected when the online value changes. These details turn a moisture percentage into an actionable boiler-fuel control input.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.iso.org/standard/83191.html?browse=tc">ISO 18134-1:2022, Solid biofuels — Determination of moisture content — Part 1: Reference method</SourceLink>. Reference oven method and as-received wet-basis reporting convention.</li>
        <li><SourceLink href="https://www.forestresearch.gov.uk/tools-and-resources/fthr/biomass-energy-resources/fuel/woodfuel-production-and-supply/woodfuel-processing/effect-of-moisture-content/">Forest Research, “Effect of moisture content”</SourceLink>. Fuel-moisture effects on energy density, combustion, emissions, storage, and transport.</li>
        <li><SourceLink href="https://www.forestresearch.gov.uk/tools-and-resources/fthr/biomass-energy-resources/fuel/woodfuel-production-and-supply/woodfuel-processing/">Forest Research, “Woodfuel processing”</SourceLink>. Fresh wood moisture context, common wood-chip boiler ranges, and the need to match fuel to equipment requirements.</li>
      </ul>
    </>
  );
}

function SodaAshMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why a dry soda-ash product can become a wet handling problem</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Soda ash is sodium carbonate, an important raw material for glass, chemicals, detergents, and other industrial products. The <SourceLink href="https://www.usgs.gov/centers/national-minerals-information-center/soda-ash-statistics-and-information">U.S. Geological Survey</SourceLink> identifies it as an essential input to glass, chemicals, and detergents; the U.S. Environmental Protection Agency reports that glass manufacturing accounted for about 47% of U.S. soda-ash consumption in 2019. For a producer or glass-batch operator, moisture is therefore not merely a laboratory number: it can change how a high-throughput powder moves from the dryer through cooling, storage, conveying, and batch preparation.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Sodium carbonate is hygroscopic. NIST&apos;s certificate for a sodium-carbonate standard reference material states that it may form a cake on extended storage and specifies dry handling and desiccator storage for the reference material. <SourceLink href="https://tsapps.nist.gov/srmext/certificates/191d.pdf">That NIST certificate</SourceLink> is laboratory guidance rather than a commercial-product specification, but it confirms the central process risk: a satisfactory dryer-outlet value does not guarantee the condition of powder that has passed through humid air, a cooler, a bin, or a long transfer route.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: distinguish water pickup from the product chemistry</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Soda ash can contain or form sodium bicarbonate, so loss on heating is not automatically identical to water. ASTM E359-17 covers commercial soda-ash analysis and describes moisture as a calculation: it subtracts volatile products from sodium-bicarbonate decomposition from loss on heating. <SourceLink href="https://www.iteh.eu/catalog/standards/astm/6065a045-9166-4f61-aae2-54e420b16b6b/astm-e359-17">The published standard summary</SourceLink> is a useful warning against calibrating an online water signal to an undefined &ldquo;oven loss&rdquo; number. Before commissioning, decide whether the control variable is moisture by the plant&apos;s approved method, total loss on heating, sodium bicarbonate content, or a customer-specific acceptance value.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Humidity can also change the chemical form at the particle surface. In a peer-reviewed ATR-FTIR study of pure sodium-carbonate aerosol particles, the material first absorbed water to form sodium-carbonate monohydrate at 72.0% relative humidity and deliquesced at 84.5% RH. <SourceLink href="https://hero.epa.gov/reference/7716482/">The indexed study</SourceLink> used aerosol-scale particles, so these values are not plant alarm limits for dense or light soda ash. They do, however, show why a humidity upset, cooling-zone condensation, or poorly sealed transfer must be investigated as a process event—not dismissed as random instrument drift.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Map the process before selecting the control point</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        In natural soda-ash production, EPA describes trona processing that includes calcining, evaporative crystallization to sodium-carbonate monohydrate, concentration, dewatering, and drying to recover anhydrous sodium carbonate. That sequence creates more than one valid measurement question: control the dryer endpoint, verify the condition after cooling, detect moisture pickup before a storage bin, or confirm the material delivered to a glass batch. One sensor at a convenient location cannot answer all of them.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Dryer discharge:</strong> use the trend to see drying changes while there is still time to adjust thermal input, feed, gas flow, or residence time.</li>
        <li><strong>After cooling and before storage:</strong> check whether cooling air, condensation, or product temperature changes the material presented to the bin.</li>
        <li><strong>Bin discharge or final conveyor:</strong> detect humidity pickup and caking risk nearer to packaging, load-out, or glass-batch dosing.</li>
        <li><strong>Glass-batch feed:</strong> use a representative final-material trend for investigation and targeted sampling; it is not a substitute for the batch recipe or glass-quality controls.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        ALZRO&apos;s <Link href="/industries/soda-ash" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">soda-ash application page</Link> gives the broader powder-handling context. A site survey should map air in-leakage, cooler discharge temperature, transfer duration, bin residence time, dust collection, ambient humidity, and where a laboratory sample can be collected from the same moving stream as the sensor.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a consistently covered, shallow, exposed powder layer or a stable viewing port, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> for rapid moisture trending. The installation needs a stable stand-off distance, representative coverage, a clean optical path, and validation across the actual soda-ash grade, particle-size distribution, temperature, and moisture range. A surface-oriented signal is most useful when the material presentation itself is stable.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the decision depends on moisture through a deeper, changing bulk layer on a belt or in a chute, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer arrangement with load compensation can be a better engineering fit when bed depth changes and a bulk-stream value is needed. The correct choice follows material presentation and the control action, not a generic accuracy claim; ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">measurement-technology overview</Link> explains the general distinction.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and installation: make online data traceable</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Name the reference value precisely:</strong> document the analytical method, sample preparation, reporting basis, and whether bicarbonate-related volatile loss is corrected before fitting the online model.</li>
        <li><strong>Time-align material and sample:</strong> pair laboratory samples with the same material seen by the sensor, allowing for travel time through the cooler, conveyor, bin, and sampling point.</li>
        <li><strong>Cover real process variation:</strong> include normal moisture conditions, soda-ash grades, particle-size shifts, product temperature, bed depth, and expected bicarbonate variation—not only nominally dry material.</li>
        <li><strong>Engineer the measuring environment:</strong> document dust, window fouling, vibration, electrical noise, condensation, corrosion-compatible materials, access for cleaning, and safe maintenance isolation.</li>
        <li><strong>Commission in stages:</strong> first prove repeatable trend direction; then define averaging, alarm, and sampling rules; only later consider using the value for dryer or material-handling control.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality, handling, and energy benefits to verify on site</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The defensible benefit of continuous moisture measurement is earlier visibility of a changing powder stream. With a defined reference method and a clear operator response, a plant can detect a dryer or cooler change sooner, investigate humidity pickup before it becomes a storage or conveying problem, and focus laboratory checks on meaningful excursions. It may also help teams avoid an unnecessarily conservative drying margin, but any energy benefit should be calculated from the plant&apos;s own fuel, airflow, throughput, and product-quality data rather than assumed from a sensor installation.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For glass-batch supply, the practical goal is a more traceable picture of the soda ash actually reaching the batch house. Define the allowable product condition with the customer and batch formulation, then track caking incidents, transfer interruptions, laboratory results, dryer energy, and moisture excursions before and after commissioning. This keeps online data tied to measurable process outcomes rather than to a generic claim of improved quality.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.usgs.gov/centers/national-minerals-information-center/soda-ash-statistics-and-information">U.S. Geological Survey, Soda Ash Statistics and Information</SourceLink>. Definition of soda ash and its industrial-use context.</li>
        <li><SourceLink href="https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1017BOO.txt">U.S. EPA, Water Treatment Chemical Supply Chain Profile: Sodium Carbonate</SourceLink>. U.S. consumption data, industrial uses, trona processing sequence, and dry-storage guidance.</li>
        <li><SourceLink href="https://tsapps.nist.gov/srmext/certificates/191d.pdf">NIST SRM 191d Certificate</SourceLink>. Hygroscopicity, caking, storage, and controlled drying guidance for sodium-carbonate reference material.</li>
        <li><SourceLink href="https://www.iteh.eu/catalog/standards/astm/6065a045-9166-4f61-aae2-54e420b16b6b/astm-e359-17">ASTM E359-17, Standard Test Methods for Analysis of Soda Ash</SourceLink>. Commercial soda-ash analytical framework, loss-on-heating procedure, and calculated moisture approach.</li>
        <li><SourceLink href="https://hero.epa.gov/reference/7716482/">Yang et al. (2020), Journal of Environmental Sciences</SourceLink>. Sodium-carbonate water uptake, monohydrate formation, and deliquescence observations under controlled relative humidity.</li>
      </ul>
    </>
  );
}

function GreenCoffeeMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why green-coffee moisture is a process and logistics variable</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Green coffee passes through drying, cooling, storage, bagging, and transport before it reaches a roaster. Moisture therefore affects more than the dryer endpoint: it affects the condition in which beans enter a warehouse or container. The International Coffee Organization&apos;s quality-improvement guidance states that exported Arabica and Robusta should not be below 8% or above 12.5% moisture when measured by ISO 6673, with limited exceptions for identified specialty coffees. <SourceLink href="https://www.ico.org/documents/cy2012-13/pm-29e-quality-standards.pdf">The ICO quality-standard summary</SourceLink> is valuable because it names both the moisture window and the reference method; it is not a substitute for a buyer contract, origin-specific specification, or a processor&apos;s own drying validation.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Moisture needs to be read on the stated basis and method. FAO&apos;s coffee-processing guidance gives a broad green-bean context of 8% to 13%, reports average roasting mass loss of about 16%, and lists roasted coffee below 7% moisture. <SourceLink href="https://www.fao.org/4/x6939e/X6939e01.htm">That FAO reference</SourceLink> shows why green-bean handling and roasting are different control problems. A live signal at dryer discharge should be used to manage a changing process, while the agreed laboratory method remains the reference for release and commercial verification.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: beans are not a uniform powder bed</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A coffee stream can vary by species, origin, screen size, wet- or dry-process route, defect level, initial water content, bean temperature, drying rate, and cooling or storage exposure. A grab sample can confirm an average at one moment, but it may miss short-term variation across a dryer or the change that occurs while beans cool and move to storage. The practical task is to decide what material the sensor must represent: an exposed bean layer, a full conveyor bed, or a bulk transfer stream.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Drying endpoint should not be selected from a generic number alone. In a 2026 peer-reviewed study of Caturra coffee, samples were monitored during 30 to 60 °C drying until 12% wet-basis moisture, using oven-dry determination for the initial value and a calibrated portable meter for process monitoring. <SourceLink href="https://www.mdpi.com/2304-8158/15/8/1284">The published drying study</SourceLink> provides a useful example of reference testing plus rapid trend monitoring. Its temperature programme and coffee material are experimental conditions, not an industrial setpoint for every estate, mill, or mechanical dryer.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a consistently spread, exposed bean layer after drying or during a stable conveyor transfer, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> for rapid moisture trending. It needs stable sensor-to-product distance, representative coverage, minimal dust or steam interference, and a calibration set spanning the actual coffee types, screen sizes, temperatures, and normal moisture range. An optical reading should be treated as a measurement of the presented bean surface and layer, not assumed to characterize a deep or uneven pile.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        When the decision depends on moisture through a deeper, changing bulk stream in a belt or chute, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer arrangement and load compensation may be the more suitable engineering approach when bed depth or mass flow changes. The right method follows the material presentation, process geometry, and control action—not a generic accuracy claim. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online moisture-measurement technology overview</Link> explains these selection principles.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation and calibration plan</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Choose a control point with time to act:</strong> dryer discharge, post-cooling conveyor, or a transfer point before storage are usually more useful than a location after bagging, provided the stream is well presented.</li>
        <li><strong>Define the reference result:</strong> document the agreed laboratory method, sample preparation, reporting basis, sample size, conditioning, and acceptance window. Do not fit an online calibration to an undefined handheld-meter number.</li>
        <li><strong>Time-align samples:</strong> collect reference samples from the same beans seen by the instrument and account for dryer residence time, conveyor travel, cooling, and laboratory delay.</li>
        <li><strong>Include expected variation:</strong> validate across origin, variety, bean size, temperature, drying route, surface condition, layer depth, and both normal and excursion moisture values.</li>
        <li><strong>Commission in stages:</strong> first establish repeatable trend direction; then set averaging, alarms, and operator actions; only then evaluate closed-loop changes to dryer heat, airflow, or feed rate.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits worth verifying locally</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Continuous measurement can give operators earlier evidence of a wet feed change, dryer loading shift, or cooling and storage pickup. That can focus laboratory checks on real excursions and reduce the temptation to run an unnecessarily conservative drying margin. It does not prove a fixed energy saving by itself: actual energy, throughput, coffee quality, re-drying, and rejected-lot data should be measured before and after commissioning.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The most useful result is a traceable connection between the material in the dryer, the live online trend, and the accepted storage or dispatch result. Pair the online value with dryer temperature, airflow, feed rate, product temperature, ambient humidity, and laboratory verification. This turns moisture from a delayed inspection result into a process variable that the production team can investigate and manage.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.ico.org/documents/cy2012-13/pm-29e-quality-standards.pdf">International Coffee Organization, Coffee Quality Standards</SourceLink>. Export moisture context and ISO 6673 method reference.</li>
        <li><SourceLink href="https://www.fao.org/4/x6939e/X6939e01.htm">FAO, Coffee Processing</SourceLink>. Green-bean and roasted-coffee moisture context and processing properties.</li>
        <li><SourceLink href="https://www.mdpi.com/2304-8158/15/8/1284">Montalvo et al. (2026), Foods, “Effect of Temperature on the Drying Kinetics of Caturra Coffee”</SourceLink>. Peer-reviewed drying, reference-method, and monitoring context.</li>
      </ul>
    </>
  );
}

function AnimalFeedPelletMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Separate conditioning moisture from the value that matters at storage</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Feed pelleting deliberately changes the moisture and temperature of the mash before it becomes a finished pellet. FAO&apos;s feed-milling reference describes adding roughly 4% to 6% water, usually as steam, during conditioning; it reports a typical transition from about 10% to 12% moisture at ambient temperature to 15% to 16% at 80 to 90°C before compression and extrusion. <SourceLink href="https://www.fao.org/4/X5738E/x5738e0j.htm">That process description</SourceLink> explains why a conditioner or pellet-mill reading cannot be treated as a finished-product result. It describes a necessary intermediate state whose heat and water must subsequently be managed by cooling and, where needed, drying.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The final target is product- and market-specific. In one FAO hazard-analysis example for maize-based feed, pellets are cooled with sufficient aeration and a critical limit of 13% moisture is set just before packaging. <SourceLink href="https://www.fao.org/4/y1390e/y1390e0k.htm">The example</SourceLink> is useful because it names a measurement location and requires representative sampling with a calibrated meter; it is not a universal specification for every poultry, swine, ruminant, pet-food, or aquafeed formulation. Formula, fat level, pellet size, water activity, packaging, shelf life, climate, customer requirements, and local regulations must determine the approved release condition.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: a cooler can create a false sense of uniformity</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Hot pellets leave the die with an internal temperature and moisture profile, then pass through a cooler whose performance depends on air flow, bed depth, bed uniformity, pellet temperature, relative humidity, pellet size and density, moisture, and residence time. Kansas State University&apos;s feed-manufacturing guide specifically calls out those variables and notes that thicker, denser pellets need more cooling time and air flow for moisture to migrate to the surface. <SourceLink href="https://www.grains.k-state.edu/research/AnimalFeedandPetFood/feed_science_research_extension/quality_assurance_guidelines_resources/4.4%20Pelleting_FORMATTED.pdf">Its cooler guidance</SourceLink> also recommends an even pellet bed for uniform air flow and drying.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        That makes an average grab sample valuable but incomplete. A short-lived change in steam addition, die condition, fan performance, fines accumulation, cooler loading, or ambient humidity can move through the line between routine checks. A sample collected after a bin may also hide whether the event began at conditioning, cooling, or later re-wetting. For stored feeds, moisture content and relative humidity influence deterioration, insects, and fungal growth; FAO notes that a feed&apos;s moisture equilibrates with the air in storage. <SourceLink href="https://www.fao.org/4/s4314e/s4314e08.htm">Its storage guidance</SourceLink> is a reminder that a good cooler-outlet result alone does not guarantee the condition in a humid warehouse, bag, or bulk bin.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Map the control questions before choosing the measurement point</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Conditioner or pellet-mill discharge:</strong> use a temperature and process-moisture trend to investigate steam addition, mash flow, conditioning, and die behaviour. This point is early enough to act, but it is not the finished-pellet moisture value.</li>
        <li><strong>Cooler discharge:</strong> this is usually the most useful location for managing the production endpoint because it represents the material after the intended heat and moisture removal, while still allowing an operator to investigate cooler air, residence time, loading, or upstream conditioning.</li>
        <li><strong>Before bagging or bulk load-out:</strong> use a final transfer point to detect moisture pickup after cooling, post-pellet liquid application, long conveying, or temporary bin residence. It is especially useful if the release sample is taken there.</li>
        <li><strong>Warehouse or dispatch checks:</strong> use quality verification to study storage, packaging, and distribution exposure. It is normally too late for direct cooler control, but it closes the loop between the process trend and delivered product.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A site survey should follow the stream rather than the easiest mounting location: formulation and pellet diameter, nominal and peak throughput, cooler type, bed-depth range, fan status and air temperature, ambient humidity, fines behaviour, post-pellet liquids, conveyor and bin residence time, and the approved sampling point all affect what the measurement represents. The aim is a location with a stable material presentation and enough response time for a defined action.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a well-spread, exposed, and consistently presented pellet layer on a post-cooler conveyor, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> for fast trend information. The engineering requirements are a stable sensor-to-product distance, good coverage across the belt, a clean optical path, and a model validated across the actual pellet recipes, sizes, temperatures, colours, surface conditions, and normal moisture range. Treat the value as a measurement of the surface and layer presented to the sensor; do not assume it describes a deep or segregated bulk bed.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        When the control question is the water content through a deeper, changing pellet or crumble layer in a belt or chute, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer arrangement and load compensation can be the stronger engineering fit where bed depth or mass flow changes materially. Selection should follow material presentation and the decision the signal will support—not a generic accuracy claim. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online moisture-measurement technology overview</Link> explains the surface-oriented NIR and bulk-oriented microwave distinction.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and installation: make the signal comparable with the plant reference</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Define the reference result:</strong> record the approved moisture method, sample preparation, sample mass, reporting basis, conditioning, and release limit. Moisture content and water activity are related but not interchangeable; do not calibrate a water-content signal against an undefined storage-risk indicator.</li>
        <li><strong>Time-align samples:</strong> collect laboratory samples from the exact stream the instrument sees, allowing for cooler residence time, conveyor travel, sampling delay, and the instrument&apos;s configured averaging interval.</li>
        <li><strong>Include real formulation variation:</strong> validate across recipe families, pellet diameters, fat and liquid additions, colour, temperature, fines level, moisture range, and normal loading. Re-check the model when the formulation or pellet presentation changes materially.</li>
        <li><strong>Engineer the measurement environment:</strong> review dust, steam, condensation, vibration, window fouling, metal clearances, belt geometry, electrical noise, safe access, and cleaning. Fines can affect both air flow in the cooler and measurement conditions downstream.</li>
        <li><strong>Commission in stages:</strong> first demonstrate repeatable trend direction; then set averaging, alarm, and sample-investigation rules; only later consider operator guidance or automated changes to cooling or conditioning inputs.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits worth proving on site</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Continuous data can give a feed-mill team earlier evidence of a cooling upset or a wet stream before a large volume reaches storage. That supports targeted laboratory checks, more disciplined cooler maintenance, investigation of post-cooler pickup, and a more informed decision about when to hold product. It does not eliminate microbiological, mycotoxin, storage, packaging, or release-control programmes. A peer-reviewed review of feed ingredients notes that water activity affects yeast and mould growth as well as pellet-quality characteristics, and that the relationship between moisture content and water activity varies by material. <SourceLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8146707/">The review</SourceLink> is why a site should not substitute a single moisture number for broader storage-risk assessment.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The credible energy opportunity is avoiding a permanently conservative cooling or drying margin after the signal has been verified against the plant&apos;s own quality data. Track cooler air and fan energy, product temperature, moisture variation, pellet durability, rework or hold events, laboratory results, and complaints before and after implementation. This links the online value to measurable operational outcomes instead of assuming a universal saving from sensor installation.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.fao.org/4/X5738E/x5738e0j.htm">FAO, Chapter 18: Feed Milling Processes</SourceLink>. Conditioning moisture and temperature context, cooler operation, and the instruction to cool and dry pellets before storage or bagging.</li>
        <li><SourceLink href="https://www.fao.org/4/y1390e/y1390e0k.htm">FAO, Example 2: Maize-Based Animal Feed</SourceLink>. HACCP-style example of steam addition, cooler aeration, representative sampling, calibrated meter use, and a 13% pre-packaging critical limit for that example.</li>
        <li><SourceLink href="https://www.grains.k-state.edu/research/AnimalFeedandPetFood/feed_science_research_extension/quality_assurance_guidelines_resources/4.4%20Pelleting_FORMATTED.pdf">Kansas State University, Quality Feed Manufacturing Guide: Pelleting</SourceLink>. Cooler variables, bed uniformity, air-flow, density, and fines-maintenance considerations.</li>
        <li><SourceLink href="https://www.fao.org/4/s4314e/s4314e08.htm">FAO, How Should I Store My Feeds?</SourceLink>. Moisture, relative humidity, feed-equilibrium moisture, fungal-growth, and storage context.</li>
        <li><SourceLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8146707/">Zhang et al. (2021), Measures Matter—Determining the True Nutri-Physiological Value of Feed Ingredients for Swine</SourceLink>. Water-activity relationship to spoilage and pellet-quality context.</li>
      </ul>
    </>
  );
}

function PvcResinMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Start by defining the laboratory value: water and volatile matter are not automatically the same control variable</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Suspension PVC leaves polymerization as a water-bearing slurry, so drying is a material-quality and process-capacity step—not merely a final inspection. The U.S. Environmental Protection Agency&apos;s historical PVC process review describes centrifuged wet cake with usually about 25% moisture going to a rotary dryer and identifies drying as a critical phase because excess resin temperature can lead to degradation and discoloration. <SourceLink href="https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=91010K0G.TXT">That EPA process description</SourceLink> is useful background, but it is not a modern product specification or a recommended operating temperature.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For resin quality, the first question is what the laboratory is actually reporting. <SourceLink href="https://store.astm.org/d3030-23.html">ASTM D3030</SourceLink> is titled <em>Standard Test Method for Volatile Matter (Including Water) of Vinyl Chloride Resins</em>; its scope says the method quantitatively determines volatile matter, including water, and that it does not identify the components. <SourceLink href="https://committee.iso.org/cms/live/live/es/sites/isoorg/contents/data/standard/03/91/39135.html?browse=ics">ISO 1269:2006</SourceLink>, confirmed by ISO in 2024, likewise specifies two methods for volatile matter, including water, in vinyl chloride homopolymer and copolymer resins. That wording matters: a loss-on-heating or volatile-matter result may be the approved release value, while an online moisture signal is a calibrated process measurement. Do not present those values as interchangeable unless the site&apos;s method, sample preparation, and validation demonstrate that relationship.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: the dryer is only one part of the material history</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The condition at centrifuge discharge, dryer discharge, cooler discharge, silo outlet, and dry-blend feed can differ materially. A peer-reviewed PVC-drying study made with an industrial partner reports wet cake in the range of 0.2 to 0.35 kg water per kg dry PVC after centrifugation and describes pneumatic plus fluidized-bed drying to lower the remaining humidity below 0.05 kg/kg dry PVC. <SourceLink href="https://www.sciencedirect.com/science/article/abs/pii/S0032591013005305">The study</SourceLink> also reports 800 to 1,500 kJ per kg dry PVC for drying under the conditions and grades it examined. These are process-study values, not a universal resin specification, but they show why a short drying excursion can have both quality and energy consequences.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A convenient instrument location may not answer the right question. A signal immediately at dryer discharge can help operators investigate feed-cake condition, air flow, heater performance, and residence time. It does not prove the condition entering an extruder after cooling, conveying, storage, or blending with stabilizers, lubricants, pigments, impact modifiers, and fillers. Conversely, a late sample at a bagging station may confirm release condition but be too late to isolate whether a change began in dewatering, drying, cooling, or downstream pickup. Map the material route and the control action before specifying the measurement point.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Choose the measurement point around the decision</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Dryer discharge:</strong> use this position to trend drying response while there is still time to investigate feed rate, air conditions, residence time, or heat input. Account for hot-product effects and confirm that the stream is consistently presented.</li>
        <li><strong>After cooling and before storage:</strong> use this point to see the resin condition after the intended thermal treatment. It can reveal a cooling or transfer change before a large silo inventory is affected.</li>
        <li><strong>Silo outlet or pre-blend transfer:</strong> use a representative signal here when the quality question is the condition actually delivered to high-speed mixing or compounding. This is often more relevant than a supplier certificate for material that has been stored or handled on site.</li>
        <li><strong>Finished dry blend:</strong> use laboratory verification to confirm the approved compound condition. A live trend can support earlier investigation, but it should not replace the formulation&apos;s agreed release and thermal-stability checks.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A site survey should document resin grade and morphology, normal and excursion volatile-matter range, feed and belt geometry, bed-depth range, throughput, product temperature, storage time, additives, dust collection, electrical-area classification, and the sampling point. The right location has a stable, representative material presentation and enough transport time for an operator to take a defined action.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where resin powder or a dry blend forms a shallow, well-covered, exposed layer with stable stand-off distance, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> for rapid trend measurement. Its suitability depends on a clean optical path, repeatable surface presentation, controlled dust and vibration, and a calibration built from the actual resin, additive package, particle-size distribution, colour, temperature, and expected process range. An optical result should be treated as a measurement of the presented surface and layer, not assumed to represent a deep or segregating hopper.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        If the control question concerns total moisture through a deeper or changing bulk layer on a belt or chute, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. Through-layer measurement with load compensation can be the stronger engineering fit when bed depth and mass loading vary. The choice should follow the material presentation and intended response—not a generic accuracy claim. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">technology overview</Link> explains the practical difference between surface-oriented NIR and bulk-oriented microwave measurement.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and installation: prove comparability before controlling the line</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Define the reference method:</strong> record whether the plant controls ASTM D3030, ISO 1269, another validated method, or a material-specific internal procedure. Document sample mass, conditioning, heating program, result basis, and acceptance rules.</li>
        <li><strong>Sample the same material:</strong> take time-stamped reference samples from the stream observed by the sensor. Allow for dryer residence time, cooling, conveyor travel, sensor averaging, and laboratory delay before matching a laboratory result to an online record.</li>
        <li><strong>Include real variation:</strong> cover normal dry and wet conditions along with resin grade, particle-size changes, product temperature, additives, pigment or filler content, bulk density, and bed-depth variation. Revalidate after a meaningful formulation or supplier change.</li>
        <li><strong>Engineer the environment:</strong> assess dust deposition, condensation, static control, cleaning access, vibration, metal clearances, cable routing, and hazardous-area requirements. The sensor installation must not create an avoidable powder-handling or maintenance hazard.</li>
        <li><strong>Commission progressively:</strong> establish a repeatable trend first; then agree averaging, alarms, sample investigation, and operator response; only after that evaluate advisory or closed-loop changes to drying conditions.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits worth verifying locally</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The credible benefit of continuous moisture data is earlier visibility. It can show a wet-feed change, dryer drift, cooling issue, or storage-related pickup before a large quantity reaches blending or extrusion. That supports targeted laboratory checks, traceable lot investigation, and a more informed decision to hold, blend, or adjust material. It does not replace resin quality testing, dry-blend flowability checks, thermal-stability tests, dust controls, or the site&apos;s release programme.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The energy opportunity is to reduce an unnecessarily conservative drying margin only after the online trend has been verified against product quality. Track energy per tonne, throughput, product temperature, volatile-matter variation, laboratory results, off-spec events, and rework before and after commissioning. That links an instrument reading to a decision the plant can audit, rather than promising a fixed saving for every PVC grade or line.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://store.astm.org/d3030-23.html">ASTM D3030-23, Standard Test Method for Volatile Matter (Including Water) of Vinyl Chloride Resins</SourceLink>. Official scope and limitation that the method does not identify the volatile components.</li>
        <li><SourceLink href="https://committee.iso.org/cms/live/live/es/sites/isoorg/contents/data/standard/03/91/39135.html?browse=ics">ISO 1269:2006, Plastics — Homopolymer and copolymer resins of vinyl chloride — Determination of volatile matter (including water)</SourceLink>. Official scope; ISO confirms this edition as current in 2024.</li>
        <li><SourceLink href="https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=91010K0G.TXT">U.S. EPA, Vinyl Chloride — A Review of National Emission Standards</SourceLink>. Historical suspension-PVC centrifuging and drying-process context.</li>
        <li><SourceLink href="https://www.sciencedirect.com/science/article/abs/pii/S0032591013005305">Aubin et al. (2014), Powder Technology, “Modeling and simulation of drying operations in PVC powder production line”</SourceLink>. Peer-reviewed case-study values for cake humidity, residual humidity, and drying energy; grade- and condition-specific.</li>
      </ul>
    </>
  );
}

function SprayDriedDetergentPowderMoistureArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Define the water reference before controlling the spray tower</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Spray-dried laundry powders are multi-component materials, not simple mineral solids. Their water result can depend on the method, formulation, sampling point, and whether the sample has had time to equilibrate with humid air. <SourceLink href="https://www.iso.org/standard/55762.html">ISO 4317:2011</SourceLink> specifies volumetric and coulometric Karl Fischer methods for water in surface-active agents and detergents, including powders. The same standard cautions that alkaline salts such as alkali-metal silicates, carbonates, hydroxides, and borates can react with Karl Fischer reagent and produce results that are too high. This is a material-specific limitation worth resolving before an online signal is calibrated to a laboratory number.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Agree what the line actually needs to manage: total water by a validated procedure, a product-specific loss-on-drying value, a moisture trend related to handling, or a defined release test. Record sample mass, container and sealing method, conditioning time, reporting basis, and the accepted laboratory procedure. An online reading is most useful as a continuously available process variable tied to that approved reference; it is not automatically interchangeable with a different test conducted later on a packed product.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Why a tower-outlet result can differ from the condition delivered to packing</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        In a spray tower, the feed slurry, atomization, inlet air, exhaust conditions, and particle formation all shape the powder leaving the tower. A peer-reviewed pilot study of model detergent powders used slurries with 30.0 and 63.0 wt% initial water at a reported 280°C inlet and 100°C exhaust condition. <SourceLink href="https://www.sciencedirect.com/science/article/pii/S0921883122000103">Its results</SourceLink> found that slurry water content and matrix composition changed powder flow behaviour; the authors attributed the improved flow of some formulations primarily to matrix mechanical robustness rather than particle shape. Those values are study conditions, not a recipe or operating target for another tower, but they show why a single moisture number does not fully describe downstream handling.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The tower outlet answers a drying-control question. A cooler discharge, pneumatic-transfer line, post-dose blender, or packing feed answers a different question: what condition is the finished blend actually receiving after cooling, screening, perfume or other additions, and exposure to plant air? Research on spray-dried detergent powders notes that moisture uptake above a formulation-dependent relative-humidity threshold can lead to surface dissolution, stickiness, sintering, and caking. <SourceLink href="https://www.sciencedirect.com/science/article/abs/pii/S0021979719304990">The sorption study</SourceLink> supports treating humidity exposure and formulation as part of the control plan, rather than attributing every flow problem to tower drying alone.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Select the measurement point around the operating decision</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Spray-tower discharge or first enclosed conveyor:</strong> use this position to see drying response early enough to investigate slurry solids, atomization, air conditions, or tower load. Protect the sensing zone from steam, hot dust, and an unstable falling curtain.</li>
        <li><strong>After cooling and screening:</strong> use this point to trend the powder condition after the intended thermal treatment and before long transfer or storage can mask its origin.</li>
        <li><strong>After post-dosing or final blending:</strong> use a representative stream when the quality question is the condition of the formulated powder entering the packer. Confirm that segregation does not make a surface sample unrepresentative.</li>
        <li><strong>Immediately before packing:</strong> use this point for shipment-condition trending and targeted release sampling, while recognising that it may be too late to correct a tower excursion without holding product.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        During the site survey, document product grades, normal and excursion water range, bulk density, particle-size distribution, bed coverage, throughput, product temperature, post-dose sequence, dust extraction, ambient humidity, and sampling access. A measurement point is credible only when its material presentation matches the decision the operator or PLC is expected to make.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a shallow, stable, exposed layer of relatively uniform powder, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> for rapid process trending. The installation needs a repeatable stand-off distance, a clean optical path, controlled dust deposition, and calibration samples from the actual formulation, particle-size range, temperature, and moisture range. Its signal represents the material presented at the surface; it should not be assumed to average a deep hopper or segregated stream.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the decision depends on average water through a deeper or changing bulk layer, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer arrangement with load compensation may be the better engineering fit for a belt or chute where a surface signal cannot represent the full powder mass. Review bed depth, density, metal clearances, dust, temperature, safe maintenance access, and electrical-area requirements. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">technology overview</Link> explains why material presentation should lead the NIR-versus-microwave decision.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and commissioning: link the signal to a traceable sample plan</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Qualify the reference method:</strong> confirm interferences and suitability for the formula before using a laboratory water result as calibration truth. If Karl Fischer is used, address the ISO 4317 alkaline-salt caution with the laboratory.</li>
        <li><strong>Sample the same stream:</strong> take time-stamped, promptly sealed samples at the sensor location. Align the sample with conveyor travel, sensor averaging, cooler residence time, and laboratory delay before pairing data.</li>
        <li><strong>Model real production variation:</strong> include expected changes in formulation, slurry solids, bulk density, particle size, product temperature, perfumes or post-doses, and ambient conditions. Revalidate after meaningful recipe or equipment changes.</li>
        <li><strong>Stage the response:</strong> first prove a repeatable trend; then set averaging, alarms, sample investigation, and named operating actions; only after that consider advisory or closed-loop changes to tower or cooling conditions.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits worth proving on the plant&apos;s own line</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A continuous water trend can shorten the time between a process change and an investigation. It can help distinguish a tower-drying drift from a cooler, transfer, or humidity-exposure problem; target laboratory checks at genuine excursions; and give production a traceable basis to hold, blend, or adjust product. It does not by itself prove that a powder will flow, dissolve, resist caking, or meet every formulation requirement.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        This caution is supported by a separate powder-handling study: spray-dried detergent samples with higher moisture showed lower bulk porosity but higher compressibility and cake strength under the conditions tested. <SourceLink href="https://www.sciencedirect.com/science/article/abs/pii/S167420011300179X">The authors&apos; findings</SourceLink> reinforce the need to trend moisture alongside bulk density, particle size, storage humidity, consolidation, flow test results, and packer interruptions. Before claiming energy or quality improvement, compare the plant&apos;s own energy per tonne, tower and cooler conditions, laboratory results, rejected product, flowability, and packing performance before and after commissioning.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.iso.org/standard/55762.html">ISO 4317:2011, Surface-active agents and detergents — Determination of water content — Karl Fischer methods</SourceLink>. Official scope for powders, pastes, and solutions, plus the alkaline-salt interference caution.</li>
        <li><SourceLink href="https://www.sciencedirect.com/science/article/pii/S0921883122000103">Farshchi et al. (2022), Advanced Powder Technology, “Effect of matrix composition on the flowability of spray-dried detergent powders”</SourceLink>. Peer-reviewed study of slurry-water content, matrix composition, and powder flow.</li>
        <li><SourceLink href="https://www.sciencedirect.com/science/article/abs/pii/S0021979719304990">Farshchi et al. (2019), Journal of Colloid and Interface Science, “Evolution of surface micro-structure and moisture sorption characteristics of spray-dried detergent powders”</SourceLink>. Peer-reviewed humidity-sorption and caking context.</li>
        <li><SourceLink href="https://www.sciencedirect.com/science/article/abs/pii/S167420011300179X">Hassanpour et al. (2014), Particuology, “An experimental and numerical study of packing, compression, and caking behaviour of detergent powders”</SourceLink>. Peer-reviewed handling results for detergent powders at different moisture contents.</li>
      </ul>
    </>
  );
}

function RpetFlakeDryingMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">The production question is not only “is the flake dry?”</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        In an rPET line, moisture has two different jobs. At the wet end, it describes the variable load delivered by washing, rinsing, centrifuging, and mechanical dewatering. Before the extruder, it is a low-level material condition that must be compatible with the specific resin grade, extrusion process, and customer requirement. Treating those two states as one number is a common source of bad control decisions. A dryer-inlet trend can be very useful for managing energy and residence time, yet it is not automatically suitable for releasing resin to the melt process.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The scale difference matters. Fifty parts per million by mass is 0.005% moisture. EREMA cites predrying to below 50 ppm for its PET vacuum-reactor process, while a PET processing data sheet from Indorama reports undried pellets at 0.2% to 0.3% and typical dried material below 50 ppm. <SourceLink href="https://www.erema.com/us/vacurema_mpr/">These are process-specific examples</SourceLink>, not a universal release limit for every virgin PET, rPET flake, regrind, bottle, sheet, fibre, or food-contact application. The applicable resin specification and process-validation data must govern the final limit.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Why residual water becomes a quality risk at the extruder</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        PET is susceptible to hydrolytic chain scission when residual water is present during high-temperature melt processing. In a peer-reviewed study of post-consumer PET, the authors state that water promotes chain scission during extrusion and report lower intrinsic viscosity for the recycled material before reactive extrusion. <SourceLink href="https://www.mdpi.com/2073-4360/13/20/3531">Their results</SourceLink> do not establish one allowable moisture number for all plants, but they explain why a drying upset can emerge downstream as viscosity, melt-strength, colour, or product-performance variability rather than as an obvious wet-flake problem.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The process context is becoming more important as recycled-content requirements and circular-packaging investments expand. The European Commission says its Packaging and Packaging Waste Regulation entered into force in February 2025 and began applying from mid-2026, with recycled-content requirements that increase over time. <SourceLink href="https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste/packaging-packaging-waste-regulation_en">That regulatory background</SourceLink> is not a moisture specification, but it is a reason to make drying performance, lot traceability, and material-condition data easier to investigate.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: a single sensor cannot cover every moisture decision</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Washed rPET can arrive with changing surface water, flake size, fines, label or polyolefin carryover, colour, bulk density, temperature, and bed depth. Those changes affect both drying demand and how representative a sensor sees the material. At the other end of the line, a 50 ppm example is far below 0.1% moisture. An online trend tool should therefore be selected and validated for the decision it supports; it should not be presented as an automatic replacement for a low-level release method without demonstrated, material-specific performance.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        ISO 15512:2019 provides useful reference-method context. Its official summary describes several water-content methods for plastics, including a Karl Fischer approach in which water is vaporized and carried to a titration cell. It states a detection limit of 0.001% for Method E, subject to sample mass. <SourceLink href="https://committee.iso.org/standard/73834.html?browse=ics">The ISO summary</SourceLink> is a strong reason to define the laboratory method, sample mass, sample handling, and reporting basis before comparing a live process signal with a final low-moisture result.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach: separate feed management from final release</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a stable, exposed layer of washed or mechanically dewatered flake on a conveyor, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> as a fast trend for incoming water load, dewatering performance, or a drying upset. The installation needs consistent material coverage, a controlled optical distance, an accessible clean window, and paired samples from the same stream. Its practical purpose is to detect a meaningful change early enough to adjust dryer loading, thermal input, or verification sampling.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        If the operating decision depends on average moisture through a deeper, changing bulk layer, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link> with suitable loading compensation. Through-layer measurement can be a better engineering fit where surface condition is not representative, but its accuracy and useful range must still be proven on the actual flake stream. For a final low-ppm extrusion-release value, retain the agreed laboratory or validated at-line method unless an alternative has been fully qualified. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">technology overview</Link> explains why material presentation should determine the NIR-versus-microwave choice.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Choose the location by the action it enables</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>After mechanical dewatering:</strong> trend wet-feed changes before the thermal dryer. Link the signal to centrifuge, press, or washer checks and to dryer feed-rate decisions.</li>
        <li><strong>At dryer discharge or buffer-hopper inlet:</strong> use a separate process point to identify whether the drying system is moving toward its validated operating window. Consider material temperature and the delay to the extruder.</li>
        <li><strong>At the extruder feed throat:</strong> use a protected, well-defined point for process correlation, but verify that conveying and hopper residence have not allowed re-absorption or segregation.</li>
        <li><strong>At final quality release:</strong> take a representative, promptly sealed sample for the agreed low-level reference method. This is the point for a lot decision, not the first opportunity to discover a dryer problem.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Map every display, alarm, and sample to a named response. For example, a wetter post-dewatering trend might prompt a washer or centrifuge review, while a dryer-discharge shift might prompt a check of desiccant performance, air dew point, airflow, temperature, residence time, or a material bridge. Avoid connecting a live trend directly to a final pass/fail decision until the response across normal feed variation has been demonstrated.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and validation: build the comparison around timing and range</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Start with a written measurement plan: the reference method; whether results are mass fraction, percent, or ppm; the sampling tool and sample mass; the maximum time before sealing and testing; material travel time; sensor averaging period; and the operating decision each result supports. Collect time-stamped paired samples over normal production variation, including wet and dry incoming flake, flake-size distribution, fines, colour mix, temperature, throughput, bulk density, contamination level, and dryer operating states. A model built only during steady operation will not necessarily remain representative during the event it is meant to detect.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Commission in stages. First confirm safe installation, repeatable material presentation, and trend direction. Next establish the relationship to the reference method in the intended operating range, as well as alarm handling and verification sampling. Only then assess control use. Revalidate after a material-source change, washer or centrifuge modification, major dryer work, changes in flake mix or colour, new additive use, conveying changes, or a revised laboratory method.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to prove with site data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A well-placed continuous trend can reduce the time between a wet-feed or dryer disturbance and a targeted investigation. It can help keep operators from compensating blindly with excessive heat or residence time, direct Karl Fischer checks to genuine excursions, and create a better record for correlating moisture with intrinsic viscosity, melt pressure, filter loading, colour, acetaldehyde where relevant, and downstream rejects. It does not by itself guarantee a lower specific-energy number, viscosity retention, food-contact compliance, or product approval.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Prove the value on the plant&apos;s own data: incoming and dried moisture distributions, paired reference tests, dryer energy per tonne, desiccant-dew-point history, throughput, residence time, intrinsic viscosity or other agreed polymer-quality checks, extrusion stability, and rejected material. This connects the analyzer to a real operating decision while preserving the traceable measurement needed for low-level quality release.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://committee.iso.org/standard/73834.html?browse=ics">ISO 15512:2019, Plastics — Determination of water content</SourceLink>. Official summary of the plastics water-content methods, including low-level Karl Fischer capability.</li>
        <li><SourceLink href="https://www.mdpi.com/2073-4360/13/20/3531">Bordes et al. (2021), Polymers, “Structure and Properties of Reactively Extruded Opaque Post-Consumer Recycled PET”</SourceLink>. Peer-reviewed evidence connecting water, hydrolytic chain scission, and PET extrusion behaviour.</li>
        <li><SourceLink href="https://www.erema.com/us/vacurema_mpr/">EREMA VACUREMA MPR</SourceLink>. Manufacturer&apos;s current PET processing example stating predrying below 50 ppm; application-specific, not a universal material specification.</li>
        <li><SourceLink href="https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste/packaging-packaging-waste-regulation_en">European Commission, Packaging and Packaging Waste Regulation</SourceLink>. Current policy context for recyclable packaging and recycled-content requirements.</li>
      </ul>
    </>
  );
}

function CoalConveyorMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Start with an agreed total-moisture reference, not an instrument number alone</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Coal moisture influences material handling, preparation, blending, drying, and fuel use, but “moisture” is only useful when the plant agrees exactly what it means. ASTM D3302/D3302M covers total moisture in coal as it exists at the place, time, and conditions of sampling, for coal as mined, processed, shipped, or used. <SourceLink href="https://store.astm.org/d3302_d3302m-22a.html">Its scope</SourceLink> emphasizes gross-sample collection, sample preparation, and the determination itself because coal can range from water-saturated to dry. Treat that laboratory result as the approved comparator for an online signal; do not assume that a later sample from a different conveyor, stockpile, or hopper represents the same material.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Record the reporting basis beside every value. On an as-received, wet basis, a 1,000 kg conveyor sample at 12% total moisture contains 120 kg of water and 880 kg of dry solids. The same water is 13.6% on a dry basis. This distinction becomes material when production trends, laboratory certificates, supplier data, and energy calculations are compared. It also prevents a live control trend from being incorrectly treated as a settlement or referee result.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: a conveyor bed is not a uniform laboratory sample</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Rain, drainage, wash-plant operation, coal rank, particle-size distribution, fines fraction, bulk density, belt speed, loading, and segregation can all change the relationship between an instrument response and a grab sample. Water may also be unevenly distributed through the bed. The U.S. Geological Survey advises that coal samples should be shipped to the laboratory within a few days to limit the effects of oxidation and air exposure on moisture, a useful reminder that sampling and handling are part of the measurement system. <SourceLink href="https://pubs.usgs.gov/circ/c735/guideline.htm">Its coal-sampling guidance</SourceLink> also stresses that the representative sampling plan depends on the material and site.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a conveyor application, two questions need separate answers: does the sensor see the same cross-section and time window as the reference sample, and can it distinguish water from changing mass per unit area? A 2002 Fuel Processing Technology study selected the feeder point in a thermal-power fuel circuit and used a microwave installation that passed through the material layer. <SourceLink href="https://www.sciencedirect.com/science/article/pii/S0378382002000978">The authors reported</SourceLink> that through-layer measurement removed the vertical coal-and-water segregation seen by a single-point capacitive approach. That is evidence for reviewing geometry and load compensation, not a universal accuracy claim for every coal, belt, or installation.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        When the operating decision depends on average moisture through a thick, dense, or variable-depth coal stream, evaluate a through-layer <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. The transmitter and receiver should be located so that the signal passes through a stable, well-defined material layer, and a load or distance measurement should be considered when belt burden changes. The goal is to create a repeatable representation of the moving stream, rather than to infer total-bed moisture from an exposed surface alone.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can also be evaluated where the coal is presented as a consistently spread, exposed surface and the process needs rapid surface-trend feedback. In a deep, segregated, dusty, or rapidly changing conveyor bed, confirm that a surface result supports the intended operating decision before adopting it. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">measurement-technology overview</Link> outlines the practical difference between optical surface sensing and microwave through-layer measurement.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Put the signal at the process decision point</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>After dewatering or wash-plant discharge:</strong> identify a wet-feed shift early enough to adjust handling, blending, or dryer loading. Sample and calibrate on the same transfer where feasible.</li>
        <li><strong>After a dryer or crusher-dryer:</strong> trend the condition being sent to a bunker, mill, gasifier, or downstream process. Treat it as a drying-control point, not proof of moisture after later storage or transfer.</li>
        <li><strong>On a blend conveyor before a preparation or combustion circuit:</strong> correlate the average moisture of the actual feed with belt load, coal source, size distribution, and process response.</li>
        <li><strong>At loadout:</strong> use a separate, representative point when the commercial or logistics question concerns the coal shipped, recognizing that a process instrument does not replace the agreed contractual sampling and test procedure.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Map each measurement to one response: change dryer conditions, manage a wet-coal diversion, adjust blending, schedule verification sampling, or investigate a handling issue. Include transport and averaging delay in the control narrative. An online average that arrives after the relevant material has already entered a bunker is still valuable for diagnosis, but it may not be suitable for immediate closed-loop action.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and installation: protect representativeness from day one</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Build the calibration around paired, time-stamped data. Collect the reference sample from the same material stream and time period seen by the sensor, seal it promptly, and analyze it using the site&apos;s agreed method. Match the laboratory result to the online time average after allowing for material travel time. Include routine production variation—coal sources and ranks, particle-size distribution, fines, ash-related mineral content, bed depth, throughput, temperature, and normal moisture range—rather than calibrating only with one dry and one wet condition.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Survey the belt:</strong> document width, speed, trough shape, bed-depth range, cross-belt profile, coverage, particle size, dust, vibration, metal clearances, and access for safe maintenance.</li>
        <li><strong>Review loading compensation:</strong> measure or otherwise account for changing layer thickness and mass per unit area. Do not apply a model built at one belt loading to a very different burden without verification.</li>
        <li><strong>Prove performance in stages:</strong> first check trend direction and repeatability; then establish a sampling schedule, operating alarms, and operator action plan; assess automatic control only after expected coal and loading variation are represented.</li>
        <li><strong>Revalidate after a change:</strong> new coal sources, wash-plant settings, crusher screens, belt geometry, operating range, or sampling method can shift the model-to-reference relationship.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality, handling, and energy benefits to prove with site data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Continuous coal-moisture data can make a wet-feed event visible sooner, support more disciplined laboratory sampling, and help operators separate a feed-change issue from a downstream process disturbance. It does not justify a universal dryer target or a fixed energy-saving promise. In one U.S. Department of Energy NETL design case, coal at 11.12% moisture by weight was dried to about 5% using indirect low-pressure-steam heating; the values belong to that modeled gasification configuration, not to every coal or plant. <SourceLink href="https://netl.doe.gov/sites/default/files/2020-04/AST-CoalFirst-Tech-Gap-Analysis-15April2020.pdf">The NETL report</SourceLink> nevertheless illustrates why a traceable incoming and outgoing moisture balance matters to drying and feed consistency.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Verify value with plant evidence: paired laboratory and online results, moisture variability, belt loading, dryer heat, throughput, handling interruptions, blend performance, and downstream stability. This evidence-based approach is more useful than a generic return-on-investment number because it ties the analyzer to a specific operational decision and a specific material stream.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://store.astm.org/d3302_d3302m-22a.html">ASTM D3302/D3302M-22a, Standard Test Method for Total Moisture in Coal</SourceLink>. Scope and sampling/reference-method context for total moisture in coal.</li>
        <li><SourceLink href="https://pubs.usgs.gov/circ/c735/guideline.htm">U.S. Geological Survey Circular 735, Guidelines on Collecting Coal Samples</SourceLink>. Guidance on representative sampling and limiting moisture changes during handling.</li>
        <li><SourceLink href="https://www.sciencedirect.com/science/article/pii/S0378382002000978">Ponte et al. (2002), Fuel Processing Technology, “Generating a representative signal of coal moisture content to anticipate combustion control in thermal power stations”</SourceLink>. Peer-reviewed discussion of feeder selection and through-layer microwave measurement.</li>
        <li><SourceLink href="https://netl.doe.gov/sites/default/files/2020-04/AST-CoalFirst-Tech-Gap-Analysis-15April2020.pdf">U.S. DOE NETL, Coal-Based Power Plants of the Future</SourceLink>. Modeled fluid-bed coal-drying context, including stated feed and product moisture values.</li>
      </ul>
    </>
  );
}

function MilkPowderMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Begin with the finished-powder specification, not a tower outlet number</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        In milk-powder production, moisture is a finished-product attribute with a process history. It is influenced by evaporator solids, atomisation, spray-dryer air conditions, fines return, fluid-bed residence time, cooling, instantising or lecithination, and the humidity exposure between the dryer and the packer. A value from the spray tower is therefore useful for controlling the tower, but it does not by itself demonstrate the condition of powder placed into a bag or bulk container.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Product requirements must come from the applicable specification, customer agreement, and national market rules. As important public reference context, <SourceLink href="https://www.fao.org/fao-who-codexalimentarius/sh-proxy/ua/?lnk=1&url=https://workspace.fao.org/sites/codex/Standards/CXS+207-1999/CXS_207e.pdf">Codex CXS 207-1999</SourceLink> sets a maximum water content of 5% m/m for cream powder and for whole, partly skimmed, and skimmed milk powder within its scope. The same standard explicitly excludes lactose water of crystallization from its water value. That is a useful warning against treating any one oven-loss, online reading, or supplier target as interchangeable with a product-compliance result.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: multi-stage drying creates several valid but different moisture states</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A multi-stage line deliberately separates drying duties. Tetra Pak&apos;s Dairy Processing Handbook explains that powder can leave the drying chamber at a higher residual moisture and be dried and cooled in downstream fluid beds. For its two-stage example, the tower discharge is about four percentage points higher in moisture than the required final result; it also reports that multi-stage systems can save about 10% energy versus single-stage drying and operate at outlet-air temperatures roughly 15–20 °C lower. <SourceLink href="https://dairyprocessinghandbook.tetrapak.com/chapter/milk-and-whey-powdered-ingredients">Those figures are process-design context, not universal setpoints</SourceLink>: product formulation, dryer configuration, throughput, agglomeration target, and plant validation determine the operating window.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        This separation matters when investigating a trend. A wetter-than-expected tower discharge can indicate an evaporator-solids change, atomiser or air-condition shift, feed-rate disturbance, fines return, or sampling mismatch. A final-powder excursion with a stable tower trend can instead point to fluid-bed drying, cooling, pneumatic transfer, silo dwell, or pack-room humidity. Use different limits, reference samples, and operator responses for each process state. Otherwise, a single downstream laboratory value will be asked to diagnose several physically different steps.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a hygienically designed, exposed, and repeatably presented layer of cooled powder on a belt, chute, or enclosed viewing point, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link>. It can provide a fast process trend when the optical path stays clean and the observed surface represents the material that will be sampled and acted on. Its installation review should cover dust deposition, condensation, window cleaning and verification access, particle-size changes, product temperature, belt coverage, and hygienic design requirements. A surface measurement should not be represented as an automatic average through a deep or segregated powder bed.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the production decision depends on average moisture through a deeper or variable-depth stream, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link> with suitable loading compensation and product-contact safeguards. Review bed depth, bulk density, metal clearances, conveyor geometry, cleaning access, and the effect of formulation changes before selecting it. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online moisture-measurement technology overview</Link> describes why material presentation and the control question should guide the NIR-versus-microwave decision.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Put the signal where it supports a defined operating decision</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>After the spray tower, before final drying:</strong> trend the water load presented to the fluid bed and investigate changes in evaporation, atomisation, air conditions, or feed rate. Treat this as a dryer-control point, not a final-release test.</li>
        <li><strong>Fluid-bed discharge after cooling:</strong> use a representative, cooled stream to verify final drying and investigate fluidising-air, residence-time, or cooling shifts before storage. This is often the stronger point for a finished-powder process trend.</li>
        <li><strong>After agglomeration or instantising:</strong> establish a separate reference if fines return, liquid addition, lecithin application, or particle structure changes mean the pre-treatment calibration no longer represents the product.</li>
        <li><strong>Immediately before packing:</strong> monitor the condition entering the packer and identify moisture pickup during conveying, silo storage, or humid-air exposure. It is valuable for release support but may be too late for a quick drying correction.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Before installation, map material travel time from the sensor to the action, including any silo, recycle, or buffer capacity. A trend can only support control when the operator knows which material it represents, how long a correction takes to appear, and which actuator—feed rate, air temperature, airflow, fluid-bed condition, or diversion decision—has been validated for that response.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and verification: build a traceable relationship to the agreed reference method</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Establish the laboratory reference, reporting basis, sampling point, and sample-handling time before calibrating an online result. <SourceLink href="https://www.iso.org/standard/84796.html">ISO 5537:2023</SourceLink> specifies a reference method for determining moisture in all types of dried milk and dried milk products. The method provides the basis for a laboratory result; it does not remove the need to define how a production sample is collected, sealed, cooled where appropriate, and matched to the instrument&apos;s time average and material transport delay.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Take time-stamped, promptly protected samples from the same stream seen by the sensor. Include normal production variation in the validation set: whole versus skim composition, fat and protein level, concentrate solids, powder temperature, particle-size distribution, agglomeration state, fines fraction, lecithin or other permitted additions, season, and normal moisture range. Commission in stages: first prove a repeatable trend; then set averaging, verification frequency, and excursion handling; only after that assess automatic drying control. Recheck the model after a formulation, dryer, fluid-bed, or sampling-plan change.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to prove with plant data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A continuous moisture trend can shorten the delay between a process disturbance and a targeted investigation. It can help operations avoid unnecessarily conservative drying, direct laboratory work toward genuine excursions, and distinguish a tower issue from downstream moisture pickup. It does not by itself guarantee a lower energy bill, longer shelf life, better solubility, or product compliance. Prove value with the plant&apos;s own data: matched ISO-reference results, moisture variability, dryer and fluid-bed energy, air conditions, product temperature, bulk density, dispersibility or solubility measures, packaging rejects, and humidity-exposure events.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.fao.org/fao-who-codexalimentarius/sh-proxy/ua/?lnk=1&url=https://workspace.fao.org/sites/codex/Standards/CXS+207-1999/CXS_207e.pdf">Codex CXS 207-1999, Standard for Milk Powders and Cream Powder</SourceLink>. Current Codex composition table, including the 5% m/m maximum-water criterion and its lactose-water note.</li>
        <li><SourceLink href="https://www.iso.org/standard/84796.html">ISO 5537:2023, Dried milk and dried milk products — Determination of moisture content (reference method)</SourceLink>. Official scope of the current reference method.</li>
        <li><SourceLink href="https://dairyprocessinghandbook.tetrapak.com/chapter/milk-and-whey-powdered-ingredients">Tetra Pak Dairy Processing Handbook, “Milk and Whey Powdered Ingredients”</SourceLink>. Multi-stage spray drying, fluid-bed finishing, and cited energy/process context.</li>
        <li><SourceLink href="https://www.tandfonline.com/doi/full/10.1080/07373937.2018.1492614">Ribeiro et al. (2019), Drying Technology, “Real-time monitoring of milk powder moisture content during drying in a spouted bed dryer using a hybrid neural soft sensor”</SourceLink>. Peer-reviewed example of online-estimation performance and its sensitivity to unmodelled powder accumulation.</li>
      </ul>
    </>
  );
}

function AluminaHydrateFilterCakeMoistureArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Start by separating free filter-cake water from hydrate chemistry</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Alumina-refinery moisture control is easy to oversimplify. After Bayer-process precipitation, aluminium hydroxide hydrate is filtered, washed, and dewatered before calcination. The free liquid remaining in the filter cake is a controllable feed-load variable. The water built into aluminium trihydrate is different: it is part of the material chemistry and is released during calcination. The International Aluminium Institute describes the precipitated material as hydrate and notes that calciners operate at temperatures up to 1100°C to drive off chemically bound moisture. <SourceLink href="https://alustory.international-aluminium.org/mining-refining/process-refining/">Its Bayer-process overview</SourceLink> is a useful reminder that one “moisture” signal cannot represent both states without a clearly defined basis.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        That distinction determines what an online measurement should control. A signal on washed filter cake can reveal a change in filtration, wash-water carryover, cake presentation, or feed load to the calciner. It is not a direct measurement of the chemically bound water that calcination must remove, and it should not be compared casually with a finished-alumina loss-on-heating result. Define the material state and action before choosing the sensor or the alarm.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Why a small free-water change matters to the calciner feed balance</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The mass balance makes the engineering case without claiming a universal energy saving. The International Aluminium Institute uses the 156:102 molecular-weight ratio between dried hydrate and nominal Al₂O₃ when converting refinery production. Its worked example states that 100,000 tonnes of wet hydrate at 10% free moisture contains 90,000 tonnes of dried hydrate and is equivalent to 58,846 tonnes of nominal alumina. <SourceLink href="https://international-aluminium.org/wp-content/uploads/2024/03/production_reporting_guidelines_2020_alumina.pdf">The reporting guideline</SourceLink> therefore treats free water explicitly rather than hiding it inside total wet mass.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        On a running line, that same logic can be used to trend free-water tonnes per hour alongside wet-cake feed rate. If cake moisture rises while wet tonnes per hour stay constant, the calciner receives less dry hydrate and more liquid water than the display of wet mass alone suggests. The right response depends on the plant&apos;s validated operating window: investigate filtration vacuum, cake thickness, wash sequence, liquor drainage, material handling, or feed-rate planning. A live trend does not establish the cause by itself, but it can show the shift early enough for targeted checks.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: reference methods use different thermal definitions</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A laboratory result must be named precisely. <SourceLink href="https://www.iso.org/standard/36360.html">ISO 806:2004</SourceLink> specifies mass loss at 300°C and further loss on ignition at 1,000°C for aluminium oxide used in aluminium production. By convention, the standard calls these moisture on ignition (MOI) and loss on ignition (LOI); its stated calcined-alumina ranges are 0.2% to 5% mass loss at 300°C and 0.1% to 2% at 1,000°C. Those are method-scope ranges for calcined alumina, not a filter-cake specification or an online-calibration target for wet hydrate.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        ISO 806 also warns that air equilibration can greatly affect MOI and significantly affect LOI. That is important for sample design: a sample taken from a covered, washed-cake transfer and a sample left exposed at the laboratory do not necessarily describe the same condition. For the online project, agree whether the reference is free moisture of wet cake, a defined loss-on-drying test, or a finished-alumina MOI/LOI result. Do not use the same word for measurements with different temperatures, material states, and purposes.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        At a stable, exposed cake stream after filtration or washing, a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> can be evaluated for a rapid surface-trend measurement. It needs consistent cake coverage, a controlled working distance, manageable vapour and dust, an optical window that can be kept clean, and samples from the same material seen by the instrument. Use it where surface condition represents the filtration or conveyor decision—not as an automatic average of a deep or segregated bed.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the decision depends on average water through a thicker, changing cake layer or chute stream, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer method with loading compensation can be a better engineering fit when the surface cannot represent the bulk material. Review cake thickness, bulk density, belt loading, residual liquor, temperature, metal clearances, vibration, access, and the travel time from measurement to calciner action. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">moisture-measurement technology overview</Link> explains why material presentation should guide the NIR-versus-microwave choice.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Place the sensor where it supports a named decision</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Filter discharge, after the final wash:</strong> trend the free-water condition delivered by dewatering before conveying changes the material presentation.</li>
        <li><strong>Representative transfer to the calciner feed system:</strong> verify whether the feed condition arriving at the thermal section matches the upstream trend; record transport delay and any blending or recycle.</li>
        <li><strong>Calciner outlet or cooler discharge:</strong> use a separate, appropriately protected point for finished-product condition. It cannot provide a timely correction to filter performance and needs its own reference method.</li>
        <li><strong>Storage or loadout:</strong> use a separate verification point when adsorbed moisture during handling is a concern, rather than treating it as a proxy for the hydrate-feed condition.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The U.S. Centers for Disease Control and Prevention&apos;s alumina-facility description lists hydrate storage, density control, pan filtration, washing, dewatering, calcination, cooling, and gas cleaning as separate functions. <SourceLink href="https://stacks.cdc.gov/view/cdc/206809/cdc_206809_DS1.pdf">That process description</SourceLink> supports a practical installation rule: keep each measurement tied to the specific unit operation it is meant to diagnose.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and commissioning: build a defensible free-water reference</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Before modeling an online signal, write down the reference method, reporting basis, sample mass, sampling location, container, maximum hold time, material travel time, sensor averaging time, and action linked to each alarm. Take time-stamped samples from the same cake stream observed by the sensor, seal them promptly, and record filter operating state, cake thickness, particle-size distribution, liquor condition, wash sequence, temperature, and wet feed rate. A laboratory sample taken later from a hopper may be useful operationally, but it is not automatically a valid calibration pair for a filter-discharge measurement.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Commission in stages. First demonstrate safe installation, stable material presentation, and trend direction against the agreed reference. Then establish averaging, alarm limits, sample verification, and named operator responses. Consider an automated feed or filter response only after normal production variation has been represented reliably. Revalidate after meaningful changes to bauxite source, precipitation size distribution, filtration media or vacuum, wash practice, conveyor geometry, calciner-feed routing, or the laboratory method.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to prove with site data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Continuous free-water data can shorten the time between a dewatering shift and a focused investigation. With a defined response plan, it can help operators distinguish a filter or wash change from a calciner event, direct laboratory work to genuine excursions, and improve the visibility of feed-water load in the production balance. It does not itself guarantee a fixed reduction in calciner energy, emissions, soda loss, or product-MOI variation. Those outcomes depend on the refinery&apos;s equipment, heat recovery, feed characteristics, control strategy, and operating constraints.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Prove the value with plant data: wet and dry hydrate feed, paired reference results, free-water tonnes per hour, filter vacuum and wash conditions, calciner fuel or energy, product MOI/LOI where relevant, alumina quality, and unplanned operating events. <SourceLink href="https://www.iso.org/standard/51389.html">ISO 12315:2010</SourceLink>, confirmed in 2024, provides further context by defining how smelter-grade alumina is reported on dry or ignited bases. The strongest project preserves that chain of measurement rather than reducing all water-related results to one number.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://alustory.international-aluminium.org/mining-refining/process-refining/">International Aluminium Institute, Refining Process</SourceLink>. Current Bayer-process overview, including hydrate calcination up to 1100°C and chemically bound water.</li>
        <li><SourceLink href="https://international-aluminium.org/wp-content/uploads/2024/03/production_reporting_guidelines_2020_alumina.pdf">International Aluminium Institute, Alumina Production Reporting Guidelines</SourceLink>. Free-moisture accounting and the 156:102 hydrate-to-alumina conversion example.</li>
        <li><SourceLink href="https://www.iso.org/standard/36360.html">ISO 806:2004, Aluminium oxide — Determination of loss of mass at 300°C and 1,000°C</SourceLink>. Official MOI/LOI method scope, ranges, and air-equilibration caution for calcined alumina.</li>
        <li><SourceLink href="https://stacks.cdc.gov/view/cdc/206809/cdc_206809_DS1.pdf">U.S. CDC, Alumina Calcination and Storage Facility Description</SourceLink>. Process context for hydrate filtration, washing, dewatering, calcination, cooling, and gas cleaning.</li>
        <li><SourceLink href="https://www.iso.org/standard/51389.html">ISO 12315:2010, Aluminium oxide — Calculation of Al₂O₃ content of smelter-grade alumina</SourceLink>. Current, confirmed reporting framework for dry and ignited alumina bases.</li>
      </ul>
    </>
  );
}

function CementRawMillFeedMoistureArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Moisture is both a drying load and a dry-solids accounting variable</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Cement raw materials do not arrive in one predictable condition. The U.S. Environmental Protection Agency&apos;s current AP-42 section on Portland-cement manufacturing says initial moisture can range from 1% to more than 50%; in dry-process plants, it is usually reduced to below 1% before or during grinding. <SourceLink href="https://gaftp.epa.gov/ap42/ch11/s06/final/c11s06_march2022.pdf">That EPA process reference</SourceLink> establishes the scale of the drying task, but it does not create a universal control target for limestone, clay, shale, corrective materials, or any individual raw-mill design.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The first practical step is to state the reporting basis. On a wet basis, a 100 t/h stream at 10% moisture contains 90 t/h dry solids and 10 t/h water. At the same wet feed rate and 12% moisture, it contains 88 t/h dry solids and 12 t/h water. That two-point change therefore moves both the water load and the dry-material mass entering a feeder or mill. It is a transparent mass-balance illustration, not a recipe correction: each plant must decide which materials are measured, how their wet and dry masses are reconciled, and who owns the resulting adjustment.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: one name can hide different water definitions</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A stockpile sample, a belt measurement, a raw-mill outlet result, and a loss-on-ignition result may all be described casually as “moisture,” even though they represent different material states and test conditions. For mineral aggregate, <SourceLink href="https://www.astm.org/c0566-19.html">ASTM C566</SourceLink> defines total evaporable moisture as water on the surface and in pores, excluding chemically combined water. Its scope is aggregate testing, so it should not be copied automatically as a cement-raw-meal method; it is useful context for agreeing what an online signal is intended to correlate with.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Before evaluating an instrument, document the plant&apos;s reference method, moisture basis, sample location, sample container, maximum hold time, drying temperature, and treatment of chemically bound water. Keep raw-material free water separate from raw-meal chemistry and clinker-related loss on ignition. A clearly named reference prevents a plausible online trend from being calibrated against a laboratory result that answers a different question.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Process impact: make the wet-feed change visible early enough to act</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The Portland Cement Association describes cement manufacture as proportioning and grinding raw materials before kiln processing; it also notes that plants may grind raw materials dry or use a wet-grinding process. <SourceLink href="https://www.cement.org/learn/concrete-technology/how-cement-is-made">Its process overview</SourceLink> is a useful boundary for an online-moisture project: the measurement must support a specific raw-material, proportioning, grinding, or drying decision—not stand in for a complete raw-meal-quality system.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        In a dry-process line, a sudden rise in quarry limestone, clay, or alternative-raw-material moisture can change the hot-gas demand and the material condition presented to grinding. It can also change the dry fraction of a wet-weight feed. A continuous trend helps the team distinguish a wet-stockpile or transfer event from a downstream mill event sooner, then check the relevant feeder, material balance, mill differential pressure, gas condition, and laboratory result. It does not prove the cause or justify an automatic correction without site validation.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a consistent, exposed layer of limestone, clay, shale, or blended raw material on a conveyor, assess a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> when a fast surface trend is the control need. It needs repeatable coverage, a controlled stand-off distance, a clean optical path, manageable dust and vapour, and reference samples from the material actually seen by the sensor. It should not be assumed to report the average moisture through a deep, segregated bed.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the decision depends on average water through a deeper or changing conveyor layer, evaluate a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer approach with loading compensation can be the stronger engineering option when bed depth, density, or particle presentation vary. Confirm belt loading, speed, material temperature, metal clearances, vibration, dust, wash-down exposure, access, and travel time to the feeder or mill. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">technology overview</Link> explains why material presentation should guide the NIR-versus-microwave choice.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation points that support an operating decision</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Quarry or crusher discharge conveyor:</strong> use the trend to identify a changing incoming-water load before blending and storage dilute the evidence of its source.</li>
        <li><strong>Reclaim conveyor from the preblending pile:</strong> measure the material actually headed toward proportioning when the control action concerns dry-feed accounting or raw-mill drying demand.</li>
        <li><strong>Before raw-mill feed:</strong> use a representative, well-mixed location to verify the condition reaching the mill; it can be the most actionable point when multiple stockpiles or corrective materials are involved.</li>
        <li><strong>Raw-mill outlet:</strong> treat this as a separate process-verification point. It may be valuable for mill operation, but it is too late to diagnose an upstream quarry-water event on its own.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Select the location through a site survey, not convenience. Map each raw-material stream, buffer capacity, blending, belt scale, normal layer depth, dust control, hot-gas interaction, sample access, and material travel time. The correct point is the one where a sensor reading represents the material linked to a named operator or PLC response.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and commissioning: preserve the link between trend and reference</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Collect time-stamped samples from the same stream and period observed by the instrument. Seal samples promptly where evaporation matters, then record raw-material identity, particle-size distribution, source bench or stockpile, belt loading, layer depth, temperature, rain or wash-down exposure, and process rate. Include the normal range and genuine wet excursions; a calibration built only on steady, dry material will not reliably describe the disturbance that operations needs to see.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Commission in stages: prove safe installation and stable presentation first; demonstrate repeatable direction and agreement with the approved reference next; then define averaging, alarm limits, verification-sample frequency, and named responses. Consider automatic feed, gas, or drying adjustments only after transport delays and effects on raw-meal chemistry have been validated. Recheck the model after a quarry-face change, new alternative raw material, altered blending practice, material-size shift, conveyor modification, or reference-method change.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to prove with plant data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Continuous moisture data can reduce the time between a raw-material change and a focused investigation. With a defined response plan, it can make wet-feed events visible earlier, direct laboratory work to genuine excursions, and help teams avoid operating with an unnecessarily broad drying margin. It does not guarantee a fixed fuel reduction, throughput increase, chemistry improvement, or emissions result. Establish the business case with the plant&apos;s own paired reference results, wet and dry feed masses, raw-meal chemistry, mill stability, gas and drying conditions, energy use, and event records before and after commissioning.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://gaftp.epa.gov/ap42/ch11/s06/final/c11s06_march2022.pdf">U.S. EPA, AP-42 Section 11.6: Portland Cement Manufacturing (March 2022)</SourceLink>. Official process context for raw-material moisture, drying, grinding, and dry-process preparation.</li>
        <li><SourceLink href="https://www.astm.org/c0566-19.html">ASTM C566-19, Standard Test Method for Total Evaporable Moisture Content of Aggregate by Drying</SourceLink>. Definition and sampling context for total evaporable moisture in aggregate; its scope should be assessed before use on cement raw materials.</li>
        <li><SourceLink href="https://www.cement.org/learn/concrete-technology/how-cement-is-made">Portland Cement Association, “How Cement Is Made”</SourceLink>. Industry process overview for raw-material proportioning, grinding, kiln processing, and dry versus wet grinding context.</li>
        <li><SourceLink href="https://www.iea.org/reports/cement">International Energy Agency, Cement</SourceLink>. Current sector context for the importance of improving cement-production efficiency while reducing emissions.</li>
      </ul>
    </>
  );
}

function IronOrePelletizingMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why pelletizing needs a moisture-control strategy, not a single inherited setpoint</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Iron-ore pelletizing converts finely ground concentrate into green pellets that must survive handling, drying, induration, and downstream ironmaking. Water is an active part of the balling mechanism: too little can leave incomplete liquid bridges and weak growth, while too much can change pellet plasticity, size distribution, and drying behaviour. The right operating window is therefore specific to the concentrate&apos;s fineness and mineralogy, filter-cake condition, bentonite or other binder, flux additions, process-water chemistry, disc or drum settings, and pellet-quality requirements. An online value should be used to hold a validated plant window—not to apply a moisture target borrowed from another orebody.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Published laboratory work makes the point quantitatively. In one magnetite-concentrate study with 0.5% bentonite, the reported ballable range was 8.2% to 9.4% moisture; raising bentonite to 1.5% expanded the tested range to 10.5%. <SourceLink href="https://www.sciencedirect.com/science/article/pii/S003259100600338X">The authors&apos; work on wet green-pellet binding</SourceLink> is evidence that binder dosage changes the water response, not a recommended production setting for every plant. Treat moisture, binder performance, and pellet tests as one connected control problem.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: filter-cake water and green-pellet water are different process states</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Filter-cake moisture describes the concentrate received from filtration. Green-pellet moisture is the result after blending, binder and flux dosing, water addition, mixing, and balling; it is also influenced by particle-size distribution and porosity. A sensor immediately after the filter can identify an upstream dewatering shift, but it cannot prove the water condition at the balling disc. A measurement after the mixer can support water-addition control, while a result on finished green pellets may best explain drop strength, compression strength, or thermal-shock observations. These points need separate control limits and response plans.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Bentonite makes this separation especially important. A peer-reviewed comparison of bentonites reports that their montmorillonite content, water absorption, swelling, and methylene-blue absorption differed alongside green-pellet strength and shock-temperature results. <SourceLink href="https://onlinelibrary.wiley.com/doi/full/10.1155/2017/7639326">The 2017 study</SourceLink> found that reducing one tested bentonite from 1.5% to 1.0% reduced both green-pellet strength and shock temperature. This is not proof that more binder is always better; it shows why a moisture trend should be interpreted with the actual binder lot, dosage, and process-water condition.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a consistent, exposed layer of concentrate or mixed feed on a conveyor, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> for rapid surface-trend measurement. It needs repeatable belt coverage, a controlled measurement distance, a clean optical path, and samples from the same material presented to the sensor. NIR is most useful where the measured surface represents the stream involved in the operating action; it should not be treated as an automatic average of a deep, segregated bed.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the decision depends on average moisture through a deeper, changing bulk layer on a belt or chute, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer approach with loading compensation can be a stronger engineering fit when surface information alone is not representative. Review bed depth, density, belt loading, metal clearances, ore temperature, dust, vibration, maintenance access, and the transport time from sensing point to water-addition or balling response. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">technology overview</Link> explains why material presentation should lead the NIR-versus-microwave decision.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation points that give operators an actionable signal</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Filter-cake discharge:</strong> trend dewatering performance and incoming water load before dry additives and deliberate water addition change the material.</li>
        <li><strong>After intensive mixing, before balling:</strong> use a representative stream to support water-addition, binder, and feed-consistency decisions; validate that sampling can be safely synchronized.</li>
        <li><strong>Green-pellet transfer to the induration machine:</strong> use this point for product-condition trending alongside size distribution, drop number, and green compression tests rather than as a direct substitute for them.</li>
        <li><strong>After drying or induration:</strong> use a separate quality or energy-verification point when the goal is to investigate furnace behaviour; it cannot provide a timely correction to balling.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Do not locate an instrument solely where the structure is convenient. Document the material path, residence time, recycle streams, water-injection location, binder addition, belt speed, and sampling access. The useful location is the one that makes the sensor value comparable with the laboratory sample and early enough for a named action.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and sampling: maintain a defensible reference relationship</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Agree the reference method, reporting basis, and sampling protocol before modeling an online signal. <SourceLink href="https://www.iso.org/standard/72159.html">ISO 3087:2020</SourceLink>, confirmed in 2026, specifies a method for determining the moisture content of a lot of natural or processed iron ore; its scope is useful context for disciplined sampling and sample preparation. It is not, by itself, a green-pellet control specification. For online calibration, take time-stamped, promptly sealed samples from the same stream and align them with material travel time, sensor averaging, laboratory handling, and the relevant control decision.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Include real production variation in the calibration set: concentrate blend, particle-size distribution, filter-vacuum performance, binder type and lot, additive dosage, water chemistry, moisture range, bed depth, temperature, and recycle ratio. Commission in stages: first prove a repeatable trend against the agreed method; then establish averaging, alarms, verification sampling, and operator responses; only later evaluate closed-loop water addition. Revalidate after a meaningful change in ore source, binder, filtration, mixing, or material presentation.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to prove on the plant&apos;s own data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A continuous moisture trend can shorten the time between a filtration or mixing change and a targeted investigation. With a defined response plan, it can help operators distinguish a dewatering shift from a water-addition or binder issue, direct laboratory checks to genuine excursions, and avoid operating unnecessarily far from a validated window. It does not establish a guaranteed increase in pellet strength, productivity, or energy performance on its own. Compare the plant&apos;s own moisture, pellet-size distribution, drop number, green and dry compression strength, induration energy, and fired-pellet quality before and after commissioning.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.iso.org/standard/72159.html">ISO 3087:2020, Iron ores — Determination of the moisture content of a lot</SourceLink>. Current, confirmed scope for moisture determination of natural and processed iron ore.</li>
        <li><SourceLink href="https://www.sciencedirect.com/science/article/pii/S003259100600338X">Forsmo et al. (2006), Powder Technology, “Binding mechanisms in wet iron ore green pellets with a bentonite binder”</SourceLink>. Peer-reviewed green-pellet moisture, liquid-saturation, and binder-dose results.</li>
        <li><SourceLink href="https://onlinelibrary.wiley.com/doi/full/10.1155/2017/7639326">Liu et al. (2017), Journal of Chemistry, “Effect of Bentonite on the Pelleting Properties of Iron Concentrate”</SourceLink>. Peer-reviewed evidence on bentonite properties, dosage, and green-pellet performance.</li>
        <li><SourceLink href="https://www.sciencedirect.com/science/article/pii/S0254058426007662">Impact of filter cake water chemistry on bentonite functionality and pellet quality in magnetite pelletizing (2026)</SourceLink>. Recent peer-reviewed process study on residual moisture chemistry and bentonite functionality.</li>
      </ul>
    </>
  );
}

function SugarBeetPulpDryingMoistureArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why beet-pulp moisture deserves its own control strategy</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Sugar-beet processing produces both sugar and co-products. The U.S. Environmental Protection Agency (EPA) describes a typical livestock-feed sequence in which beet pulp leaves the diffuser, passes through a pulp press and a pulp dryer, then moves to pelletizing and pellet cooling. <SourceLink href="https://www.epa.gov/sites/default/files/2020-10/documents/c9s10-1b.pdf">EPA&apos;s AP-42 process diagram</SourceLink> makes an important operational point: moisture is not one number for the whole by-product route. The water condition after diffusion, after pressing, at dryer discharge, after pelletizing, and after cooling can each answer a different production question.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The water load entering drying is substantial. EPA&apos;s sugar-beet-processing background report says wet pulp from diffusion is typically pressed in horizontal double-screw presses from about 95% to about 75% moisture, before molasses addition and drying in a direct-fired horizontal rotating drum. <SourceLink href="https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100RH3S.TXT">The EPA report</SourceLink> also records typical dryer entrance temperatures of 482 to 927 °C (900 to 1,700 °F). These are process-description data, not universal operating settings. They do show why a delayed laboratory result can arrive too late to help a dryer operator respond to a change in press performance, feed rate, or added molasses.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: separate press performance, drying and finished-feed condition</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A measurement immediately after the press is primarily an indicator of dewatering performance and incoming thermal load. A measurement at dryer discharge can support a drying decision. A measurement after the pellet mill or cooler is a finished-product or post-process-pickup check. Treating all three locations as interchangeable makes it harder to find the source of a moisture excursion.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The scale of the water balance is easy to underestimate. At 75% moisture on a wet basis, one metric tonne of pressed pulp contains 250 kg of dry solids and 750 kg of water. If the dry-solids mass is conserved, the product mass at a site-selected final moisture fraction <em>M</em> is 250/(1 − <em>M</em>) kg; the difference from the incoming tonne is water removed. That is a transparent mass-balance aid for comparing process conditions, not a specification for pellet moisture. The final acceptance value must come from the customer, feed-product definition, and the plant&apos;s validated method.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Definitions matter at the front end as well. EU feed-material legislation defines wet beet pulp as extracted beet slices with a minimum 82% moisture and pressed beet pulp as mechanically pressed material with a maximum 82% moisture; it separately defines dried beet pulp as pressed material that has been dried. <SourceLink href="https://eur-lex.europa.eu/eli/reg/2017/1017/oj/eng">Commission Regulation (EU) 2017/1017</SourceLink> is useful classification context, not a universal dryer target or a substitute for a commercial contract.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a consistent, exposed layer of pressed pulp or dried product on a conveyor, assess a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> when a fast surface trend is sufficient for the operating decision. It needs stable material coverage and sensor distance, a clean optical path, manageable steam and dust, and reference samples taken from the same material presented to the sensor. NIR should not be assumed to represent the average moisture through a deep, uneven or compacted bed.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the decision depends on moisture through a deeper, changing conveyor layer or a dense bulk stream, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer arrangement with loading compensation can be the stronger engineering fit when bed depth varies and a bulk-stream value is needed. The selection should follow material presentation, sampling access and the intended control action—not a generic accuracy claim. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">technology overview</Link> explains the practical difference between surface-oriented NIR and through-layer microwave measurement.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation points that support a named operator action</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Press discharge:</strong> trend press performance and incoming dryer water load before added molasses or other later changes obscure the cause.</li>
        <li><strong>Dryer discharge:</strong> use a representative stream with enough transport time to investigate feed rate, thermal input, gas flow or residence-time changes.</li>
        <li><strong>Before pelletizing:</strong> use this as a separate conditioning point when the question is how dryer-outlet material is arriving at the pellet mill.</li>
        <li><strong>After pellet cooling, before storage or load-out:</strong> verify the material condition closer to dispatch and investigate moisture pickup from cooling air, storage or transfer.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Select the location through a site survey rather than structural convenience. Document pulp type, press configuration, molasses-addition point, conveyor speed and coverage, layer depth, dryer configuration, product temperature, dust and vapour, cooler air, ambient humidity, storage residence time, maintenance access, and the travel time between sensor, sample point and potential control action.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and verification: define the reference before fitting the model</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Do not calibrate an online instrument to an undefined &ldquo;oven loss.&rdquo; ICUMSA Method GS8-6 (2019) is an accepted vacuum-oven gravimetric method for moisture of dry sugar-beet pulp. Its published summary states repeatability and reproducibility limits of 0.49 and 1.60 g per 100 g, respectively, under the stated conditions. <SourceLink href="https://www.icumsa.org/methods/icumsa-method-gs8-6-2019/">The ICUMSA method record</SourceLink> provides a clear example of the kind of named method an online trend should be compared with; confirm that its scope, sample preparation and reporting basis match the plant&apos;s product and contract.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Time-align samples:</strong> collect and promptly seal reference samples from the stream observed by the sensor, allowing for belt travel, mixer or pellet-mill residence time, cooling and laboratory delay.</li>
        <li><strong>Cover real variation:</strong> include press condition, molasses rate, pulp particle presentation, product temperature, bed depth, throughput, normal moisture range and genuine excursions in the validation set.</li>
        <li><strong>Protect the measurement environment:</strong> engineer for steam, dust, condensation, window fouling, vibration, cleaning access and safe maintenance isolation.</li>
        <li><strong>Commission in stages:</strong> first demonstrate stable trend direction against the approved method; then establish averaging, alarms, resampling rules and named operator responses; consider automatic changes only after transport delays and process effects are proven.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to prove with plant data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Continuous moisture measurement can shorten the time between a press or dryer disturbance and a targeted investigation. With a defined response plan, it can help teams distinguish an upstream dewatering change from a dryer issue or post-cooler pickup, focus laboratory checks on meaningful excursions, and avoid operating with an unnecessarily broad drying margin. It cannot establish a fixed energy saving, pellet-durability improvement or finished-moisture result on its own.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Build the business case from the plant&apos;s own data: matched online and reference results, wet-feed and dry-product mass, press performance, molasses rate, dryer fuel and airflow, throughput, pellet-mill load, cooler conditions, rejected or reworked product, and storage or load-out events. This connects a live measurement to outcomes that operations, quality and feed customers can verify.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.epa.gov/sites/default/files/2020-10/documents/c9s10-1b.pdf">U.S. EPA, AP-42 Section 9.10.1.2: Sugarbeet Processing</SourceLink>. Official flow diagram from diffuser through press, dryer, pelletizing and pellet cooling.</li>
        <li><SourceLink href="https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100RH3S.TXT">U.S. EPA, Emission Factor Documentation for AP-42 Section 9.10.1.2</SourceLink>. Pressed-pulp moisture context, dryer type and reported dryer-entry temperature range.</li>
        <li><SourceLink href="https://www.icumsa.org/methods/icumsa-method-gs8-6-2019/">ICUMSA Method GS8-6 (2019), Moisture of Beet Pulp by Vacuum Oven Drying</SourceLink>. Accepted gravimetric moisture method and published precision limits.</li>
        <li><SourceLink href="https://eur-lex.europa.eu/eli/reg/2017/1017/oj/eng">Commission Regulation (EU) 2017/1017</SourceLink>. Definitions and moisture-declaration context for wet, pressed and dried sugar-beet pulp feed materials.</li>
      </ul>
    </>
  );
}

function DdgsDryerDischargeMoistureArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Why DDGS moisture is a dryer-house and handling question</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Distillers dried grains with solubles (DDGS) is not simply &ldquo;dried grain.&rdquo; In a typical dry-mill ethanol plant, the stillage route separates solids from whole stillage; thin stillage can be recycled as backset or concentrated by evaporation; and condensed solubles may be recombined with the solids before drying. <SourceLink href="https://www.epa.gov/sites/production/files/2020-10/documents/b9s12-3.pdf">The U.S. EPA&apos;s distillery process documentation</SourceLink> describes this sequence and notes that steam-heated or flash dryers are commonly used. That sequence means a dryer-discharge moisture signal must be interpreted alongside wet-cake condition, solubles addition, throughput and the product&apos;s cooling and handling history.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The reason for drying is practical as well as commercial. USDA&apos;s Economic Research Service says distillers grains intended for shipment are commonly dried to roughly 10% to 15% moisture, which raises production cost but extends shelf life and reduces hauling cost. <SourceLink href="https://www.ers.usda.gov/amber-waves/2019/october/dried-distillers-grains-ddgs-have-emerged-as-a-key-ethanol-coproduct">Its DDGS overview</SourceLink> gives that range as industry context, not a product specification. A plant&apos;s actual release limit must be set by its feed-safety program, customer agreement, product grade, packaging or bulk-shipping method, climate and validated storage plan.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: do not mix four different moisture questions</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Moisture at the centrifuge or press exit indicates dewatering performance and the water load entering the dryer house. Moisture after condensed-solubles blending reflects a changed feed composition and thermal load. Moisture at dryer discharge supports a drying decision. Moisture after cooling, screening or transfer is closer to the condition seen by storage, load-out or a feed mill. A single reading cannot identify the cause of an excursion unless its place in that sequence is clear.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        This distinction is especially important because DDGS flow is influenced by more than water content. The U.S. Grains Council&apos;s DDGS handbook identifies moisture and ambient relative humidity as major contributors to bridging, caking and poor flowability, while also naming particle size, solubles proportion, dryer temperature and dryer-exit moisture as relevant factors. <SourceLink href="https://grains.org/wp-content/uploads/2018/06/Chapter-9.pdf">Its handling chapter</SourceLink> notes that drying below 12% is generally assumed acceptable only under moderate temperature and humidity and that long-term optimum storage conditions have not been established. Use that as a design caution rather than treating 12% as a guaranteed no-caking threshold.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Make the water load visible with a wet-basis mass balance</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A wet-basis calculation helps operators see why small percentage changes matter at high throughput. For example, one metric tonne of material at 35% moisture contains 650 kg dry solids and 350 kg water. If dry solids are conserved and that stream leaves a dryer at 12% moisture, the corresponding product mass is 650/(1 − 0.12) = 739 kg. The difference, about 261 kg, is water removed. This is a mass-balance illustration, not a recipe for a dryer or a finished-DDGS target; real plants must account for solubles addition, recycle, dust collection, sampling basis and any other stream changes.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Use the calculation comparatively. A moving dryer-feed moisture trend, together with wet-feed mass rate and dryer-discharge moisture, can tell the team when the evaporative load has changed. It cannot by itself show whether the cause is centrifuge performance, syrup ratio, uneven mixing, bed depth, dryer-gas conditions or a measurement problem. Those variables should be recorded with each verified excursion.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a consistent, exposed layer of DDGS on a conveyor after drying or cooling, assess a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> when a rapid surface-oriented trend is enough for the decision. The installation needs stable product presentation, repeatable layer coverage, controlled sensor distance and an optical path protected from dust, steam, condensation and window fouling. Reference samples must come from the same stream and time represented by the sensor.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the operating decision depends on a deeper or less-uniform bulk layer, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer arrangement with loading compensation can be a stronger fit when bed depth and bulk density vary and a bulk-stream signal is needed. Technology selection should follow the required sampling volume, physical installation, product temperature, dust environment, particle-size distribution, likely composition variation and intended action—not a generic accuracy claim. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">technology overview</Link> describes the practical distinction between surface-oriented NIR and through-layer microwave measurement.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation points tied to a named operating action</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>After centrifuging or pressing:</strong> trend dewatering performance and incoming dryer load before solubles addition changes the stream.</li>
        <li><strong>After wet-cake and condensed-solubles blending:</strong> expose variation in the actual dryer feed, provided the blend is sufficiently homogeneous and a representative sample can be collected.</li>
        <li><strong>At dryer discharge:</strong> support dryer monitoring with enough downstream transport time to investigate gas conditions, feed rate, recycle or residence-time changes.</li>
        <li><strong>After cooling, before storage or load-out:</strong> verify the condition closer to the handling interface and distinguish a drying issue from post-dryer moisture pickup.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Select the point in a site survey, not from a generic layout. Document material temperature, conveyor speed and loading, bed depth, flow profile, product fines, recycle location, syrup addition and mixing, dust extraction, air leakage, ambient humidity, maintenance access, cleaning method, sample location and the transport time from sensor to any operator response. A safe, representative sample point is part of the measurement system—not an afterthought.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and verification: agree the laboratory truth first</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Calibrate an online signal against a named, site-approved reference rather than an undefined &ldquo;oven loss.&rdquo; The U.S. Grains Council&apos;s recommended DDGS analytical procedures list NFTA Method 2.2.2.5, laboratory dry matter at 105 °C for 3 hours, for moisture in DDGS trading standards. <SourceLink href="https://grains.org/wp-content/uploads/2019/07/USGC-Precision-DDGS-Handbook-2019_07_02-WEB.pdf">The handbook&apos;s laboratory-procedures chapter</SourceLink> provides the method and conditions. Confirm the plant&apos;s applicable contract, laboratory equipment, sample preparation, reporting basis and any local requirements before using it as the reference; this article does not substitute for those controls.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Time-align every paired result:</strong> allow for material travel, mixing, dryer and cooler residence time, sample transport and laboratory turnaround.</li>
        <li><strong>Capture normal production variation:</strong> include different wet-cake conditions, solubles ratios, product temperatures, throughput, grades, particle presentation and genuine moisture excursions in the validation set.</li>
        <li><strong>Control the sample itself:</strong> take representative increments, seal promptly to limit moisture change, identify sample location and time, and retain the plant&apos;s documented chain of custody.</li>
        <li><strong>Commission in stages:</strong> prove stable trend direction against the approved reference, then define averaging, alarms, resampling rules and operator responses before considering automatic process changes.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to prove on site</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A continuous moisture trend can shorten the time between a feed or dryer disturbance and a targeted check. With an agreed response plan, it can help distinguish increased dryer load from a post-cooler or storage issue, direct laboratory work toward meaningful excursions and reduce reliance on an unnecessarily wide drying margin. It does not demonstrate a fixed energy saving, prevent every flowability event or guarantee a feed-quality result by itself.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Build the business case from plant data: paired online and reference values, wet-cake dry solids, solubles-addition rate, dryer fuel or steam, dryer-gas and discharge temperatures, throughput, recycle, cooling-air condition, product bulk density, rejected or reworked material, storage observations and load-out events. This gives production, quality and commercial teams a common record for deciding whether measurement is improving the process they actually operate.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.epa.gov/sites/production/files/2020-10/documents/b9s12-3.pdf">U.S. EPA, Emission Factor Documentation for AP-42 Section 9.12.3: Distilled Spirits</SourceLink>. Process description for grain stillage separation, thin-stillage concentration, recombination and drying.</li>
        <li><SourceLink href="https://www.ers.usda.gov/amber-waves/2019/october/dried-distillers-grains-ddgs-have-emerged-as-a-key-ethanol-coproduct">U.S. Department of Agriculture, Economic Research Service: Dried Distillers Grains</SourceLink>. Industry context for roughly 10% to 15% DDGS moisture, transport and shelf life.</li>
        <li><SourceLink href="https://grains.org/wp-content/uploads/2019/07/USGC-Precision-DDGS-Handbook-2019_07_02-WEB.pdf">U.S. Grains Council, Precision DDGS User Handbook, Chapter 7</SourceLink>. Recommended DDGS laboratory procedure: NFTA 2.2.2.5, 105 °C for 3 hours.</li>
        <li><SourceLink href="https://grains.org/wp-content/uploads/2018/06/Chapter-9.pdf">U.S. Grains Council, Precision DDGS User Handbook, Chapter 9</SourceLink>. Handling, storage, moisture, humidity, caking and flowability context.</li>
        <li><SourceLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8429502/">Akinola et al. (2021), Foods: Impacts of Ethanol Production and Drying Conditions on DDGS Properties</SourceLink>. Peer-reviewed discussion of physical, chemical and flowability factors in DDGS.</li>
      </ul>
    </>
  );
}

function AmmoniumPhosphateGranuleMoistureArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Treat the dryer and the cooler as different moisture-control decisions</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Granular ammonium phosphate products such as MAP and DAP pass through a sequence in which water has different meanings: slurry and granulation water establish the wet feed, dryer-discharge moisture indicates the thermal endpoint, and post-cooler moisture describes the condition entering screening, coating, storage, or bagging. The U.S. Environmental Protection Agency&apos;s process description for ammonium phosphate manufacture is a useful map of this sequence. For the traditional process it documents an ammonium-phosphate slurry containing 22% water, granulation in a rotating drum, rotary drying, cooling, and double-deck screening; it describes saleable product in the 1–4 mm range, with off-size material returned to the process. <SourceLink href="https://www.epa.gov/sites/production/files/2020-09/documents/final_background_document_for_phosphate_fertilizers_section_8.5.pdf">EPA&apos;s AP-42 background document</SourceLink> describes a process configuration, not a universal recipe or a moisture specification for every fertilizer grade.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The practical consequence is simple: a correct online reading at one point can still answer the wrong question. A measurement before the dryer helps quantify evaporation duty. A dryer-discharge trend supports a dryer response. A protected measurement after cooling is more relevant to handling and packaging. Do not use one signal to claim all three outcomes, or assume that a generic residual-moisture target applies across MAP, DAP, NPK grades, recycled fines ratios, coatings, storage climates, and customer specifications.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: a bulk average can obscure temperature, fines, and local water effects</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Caking is not predicted by moisture alone. The International Fertilizer Development Center&apos;s physical-properties manual includes distinct procedures for critical relative humidity, moisture absorption and penetration, flowability, caking tendency, particle-size analysis, bulk density, crushing strength, abrasion resistance, dustiness, and conditioner adherence. <SourceLink href="https://hub.ifdc.org/handle/20.500.14297/1712">IFDC&apos;s manual</SourceLink> is important context: moisture control should be part of a product-quality plan that also considers granule size, fines, coating, strength, storage load, and environmental exposure.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Product temperature deserves equal attention. A peer-reviewed study of granular NPK fertilizer reported that, when product is packed warm, water can leave the granules inside moisture-proof packaging, raise local air humidity, and increase moisture at granule-to-granule interfaces; the authors connected that surface condition with agglomeration risk. <SourceLink href="https://www.tandfonline.com/doi/abs/10.1080/07373930008917719">The study</SourceLink> does not create a single permissible packing temperature, but it explains why a cooler-discharge measurement should be trended with product temperature and ambient conditions rather than treated as an isolated number.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Process impact: quantify water removal, then investigate the cause of a shift</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A wet-basis mass balance makes an online trend operationally useful. For example, a 20 t/h granule stream at 4% moisture contains 19.2 t/h dry solids and 0.8 t/h water. If dry solids are conserved and the same stream leaves the dryer at 2% moisture, its product flow is about 19.59 t/h and about 0.41 t/h of water has been removed. This is an illustration, not a MAP, DAP, or NPK setpoint: actual calculations must account for recycle, dust recovery, coating additions, sampling basis, and any composition changes.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Use that calculation to make questions sharper. If wet-feed rate and incoming moisture rise while dryer exhaust conditions and final moisture move together, the evaporative load has changed. If dryer-discharge moisture is stable but the post-cooler signal rises, inspect cooling-air conditions, product temperature, transfer exposure, fines, coating location, and sampling method before changing dryer duty. A reliable trend reduces the time to investigate; it does not identify the root cause by itself.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a stable, exposed layer of finished granules on a conveyor after drying or cooling, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> for rapid surface-oriented trend measurement. The application needs repeatable layer coverage, a controlled stand-off distance, a clean optical path, and a window or sensor face protected from dust, steam, condensation, and product build-up. Build the calibration from the actual grade range, particle-size distribution, coating condition, temperature, and material presentation—not just from stable, uncoated production samples.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the operating decision requires an average through a deeper or changing bulk bed, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer measurement with loading compensation can be the stronger engineering candidate when bed depth and bulk density vary beyond what a surface trend represents. Review belt geometry, depth variation, metal clearance, fines carryover, temperature, conveyor vibration, service access, and the time between the sensor and the corrective action. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">technology overview</Link> explains why material presentation and the required sampling volume should drive method selection.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation points tied to a named response</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Granulator or wet-feed discharge:</strong> trend the water load entering the dryer and investigate slurry, recycle, or granulation changes; do not present this result as finished-product moisture.</li>
        <li><strong>Rotary-dryer discharge:</strong> use this point for dryer duty, gas condition, feed-rate, and residence-time decisions before cooling changes the material state.</li>
        <li><strong>Cooler discharge, before screening:</strong> distinguish dryer endpoint from cooling performance and identify whether temperature or ambient exposure is changing the handling condition.</li>
        <li><strong>After screening and coating, before storage or bagging:</strong> use a representative protected stream for shipment-condition trending and targeted release sampling, especially when recycled fines or coatings change the composition seen upstream.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A site survey should record product grade, normal moisture and temperature range, granule-size distribution, recycle ratio, coating formulation and position, belt coverage, layer depth, airflow, dust extraction, ambient humidity, sample access, maintenance clearance, hazardous-area requirements, and the named PLC or operator response for a deviation. The useful point is not necessarily the first empty section of conveyor; it is the point whose material state matches the decision.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and verification: match the laboratory result to the same material state</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Agree the laboratory reference method, sample preparation, reporting basis, and acceptance rule before fitting an online correlation. The reference must be appropriate for the grade and the site&apos;s quality system. IFDC&apos;s fertilizer guidance and its 2022 bulk-blending material both emphasize that physical quality depends on representative sampling and multiple material properties, not a single unexamined number. <SourceLink href="https://hub.ifdc.org/items/03f43238-3993-4987-b2d4-cf6fe141fa46">The IFDC blending guidance</SourceLink> describes checks for properties including shape, dust content, solubility, and bulk density alongside compatibility.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Time-align pairs:</strong> account for dryer, cooler, screening, coating, conveyor, sampling, and laboratory delays so the online signal and retained sample describe the same material.</li>
        <li><strong>Include real variation:</strong> collect paired data across product grades, particle sizes, recycle ratios, coating status, throughput, temperature, normal humidity conditions, and actual excursions.</li>
        <li><strong>Protect sample integrity:</strong> take representative increments, promptly seal and label samples, and prevent a warm or hygroscopic sample from gaining or losing water before the approved test.</li>
        <li><strong>Commission in stages:</strong> demonstrate repeatable trend direction first, then establish averaging, alarm limits, resampling rules, and operator actions before enabling automatic changes.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to prove with plant data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A validated online trend can shorten the interval between a granulation, drying, or cooling disturbance and a targeted check. With a defined response plan, it can help direct laboratory work to real excursions and reveal when the dryer is operating with a wider margin than current feed conditions require. It does not prove a fixed energy reduction, eliminate every caking event, or replace tests for granule strength, size, dust, coating, flowability, and storage behavior.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Evaluate the result using the plant&apos;s own record: paired online and laboratory values, wet-feed rate, recycle mass, product temperature, dryer inlet and outlet conditions, fuel or electrical use, cooling-air data, coating rate, fines and oversize fraction, caking observations, bagging interruptions, and storage results. This evidence lets production and quality teams decide whether the measurement is improving dryer control, cooler operation, product handling, or the transition between them.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.epa.gov/sites/production/files/2020-09/documents/final_background_document_for_phosphate_fertilizers_section_8.5.pdf">U.S. Environmental Protection Agency, AP-42 Background Document for Phosphate Fertilizers, Section 8.5</SourceLink>. Traditional ammonium-phosphate slurry, granulation, rotary drying, cooling, screening, recycle, and documented particle-size context.</li>
        <li><SourceLink href="https://hub.ifdc.org/handle/20.500.14297/1712">International Fertilizer Development Center, Manual for Determining Physical Properties of Fertilizer</SourceLink>. Procedures and terminology for humidity response, moisture absorption, flowability, caking, size, strength, dust, and related physical properties.</li>
        <li><SourceLink href="https://www.tandfonline.com/doi/abs/10.1080/07373930008917719">Walker et al., Drying Technology: Granular Fertilizer Drying and Agglomeration in Storage</SourceLink>. Peer-reviewed temperature, local humidity, and agglomeration context for granular NPK fertilizer.</li>
        <li><SourceLink href="https://hub.ifdc.org/items/03f43238-3993-4987-b2d4-cf6fe141fa46">International Fertilizer Development Center, Fertilizer Bulk Blending: Checking Compatibility of Raw Materials</SourceLink>. Physical-compatibility and representative-sampling context for granular fertilizer handling.</li>
      </ul>
    </>
  );
}

function KaolinMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Start by separating process water from the mineral&apos;s thermal behaviour</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Kaolin is processed as a mineral slurry, filter cake, dry powder, ceramic-body ingredient, coating pigment, or calciner feed. These states do not have the same moisture question. In the U.S. Environmental Protection Agency&apos;s clay-processing description, kaolin slurry is filtered and dewatered with equipment such as a filter press, centrifuge, rotary vacuum filter, or tube filter before it is either shipped or dried; the dried material may then be calcined for filler or refractory use. <SourceLink href="https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100NWX7.TXT">The EPA documentation</SourceLink> provides a useful process map: the water an operator must remove after filtration is not automatically the same quantity that a high-temperature calcination test reports.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        That distinction matters when defining the laboratory comparator. Kaolinite contains structurally associated hydroxyl groups, so a broad heating programme can include more than removable process water. ASTM D280 is explicitly titled <em>Standard Test Methods for Hygroscopic Moisture (and Other Matter Volatile Under the Test Conditions) in Pigments</em>; its scope says the result covers hygroscopic moisture <em>and other matter volatile under the test conditions</em>. <SourceLink href="https://store.astm.org/d0280-01r23.html">ASTM&apos;s current listing</SourceLink> is a reminder to record the approved method, temperature, time, sample preparation, and reporting basis rather than calling every result simply “moisture.” For an online model, the reference result must represent the process decision it will support.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: slurry, filter cake, dryer discharge, and calciner feed are different materials</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A number taken on a wet filter cake is useful for dewatering and dryer-load decisions; it is not a release result for a spray-dried ceramic powder. Likewise, a dryer-outlet measurement can guide the dryer, but it cannot by itself show what the product will be after cooling, pneumatic transfer, silo storage, or blending with another mineral. Changes in ore mineralogy, particle-size distribution, dispersion chemistry, slurry solids, filtration performance, feed temperature, cake thickness, product temperature, belt loading, fines, and humidity can each affect the relationship between an online signal and a retained laboratory sample.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The water load can be large even when the finished powder is very dry. In one EPA-documented kaolin spray-dryer test, the slurry was approximately 60% kaolin and 40% water, while the finished product contained less than 1% moisture. That is a documented test condition, not a design value or product specification. It does show why incoming slurry solids and filter-cake moisture deserve to be trended with dryer operation: a modest shift in wet-feed condition changes the evaporation duty long before the final powder fails a check.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Avoid assuming that every kaolin route needs the same endpoint. The required condition depends on whether the material will be sold as a pigment, used in a ceramic body, granulated for pressing, compacted, or calcined. An application example from B&uuml;chi identifies ceramics, paper, and construction materials as common spray-dried-kaolin uses. <SourceLink href="https://www.buchi.com/en/knowledge/applications/kaolin">Its application note</SourceLink> supports the broader point that end use changes the relevant physical properties; the approved customer specification and the plant&apos;s quality plan remain the authority for any limit.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach: match the sampling volume to the decision</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a stable, exposed layer of finished kaolin powder on a conveyor or a well-designed inspection point, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> for fast trend measurement. It requires a repeatable stand-off distance, consistent powder presentation, an optical path that is not obscured by dust or steam, and a clean viewing window. Build the calibration with the actual kaolin grades, particle-size distribution, temperature, additives, and expected moisture range—not only a stable production sample.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        At filtration discharge or on a deep, changing filter-cake or bulk-powder bed, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A through-layer measurement can be a stronger engineering candidate when the operating decision depends on the average through the material bed rather than a surface condition. Record cake or bed thickness, bulk density, belt loading, metal clearance, conveyor geometry, temperature, material build-up, access for cleaning, and the time between sensor location and corrective action. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">technology overview</Link> explains why presentation and required sampling volume should determine the method, not a generic preference for one sensor type.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Installation points that produce actionable data</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>After filtration or dewatering:</strong> trend the free-water load entering a dryer, investigate press or vacuum-filter performance, and support feed-rate or thermal-duty decisions. Do not label this result as finished-powder moisture.</li>
        <li><strong>At spray-dryer discharge or after a fluid bed:</strong> trend the powder state immediately after the main drying step, then compare it with a time-aligned laboratory sample that represents the same stream.</li>
        <li><strong>After cooling and classification, before silo or packing:</strong> use this point for finished-product verification when later handling, air transport, or sizing can change what the material represents.</li>
        <li><strong>Before calcination:</strong> use a separate feed trend to distinguish variable retained process water from thermal changes in the calciner. It complements, rather than replaces, calciner temperature, residence-time, mineralogy, and finished-product testing.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Select one point for one response. If operations need both a rapid drying-control signal and a shipment-condition verification, use two clearly defined measurement objectives instead of forcing one location to answer both questions. For related powder handling and spray-drying context, see ALZRO&apos;s <Link href="/industries/ceramics-mineral-powders" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">ceramics and mineral-powders application page</Link>.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and verification: define a comparator before collecting model data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Agree the sample protocol and laboratory method before fitting an online correlation. Define whether the result is mass loss under a stated drying condition, a customer-approved moisture result, or a different property; specify sample mass, container, test temperature, drying time, cooling practice, calculation basis, and acceptance rule. When a method reports volatile matter along with moisture under its conditions, preserve that wording in the data record. A change to the laboratory procedure silently changes the target being modelled.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Time-align the pair:</strong> account for dryer, cooler, conveying, silo, sampling, and laboratory delays so the online value and retained sample describe the same material state.</li>
        <li><strong>Include expected variation:</strong> collect data across actual ore sources, particle sizes, slurry solids, filtration conditions, grades, temperatures, production rates, and genuine process excursions.</li>
        <li><strong>Preserve the sample:</strong> take representative increments, seal and label promptly, and avoid exposure that lets a hot or hygroscopic powder gain or lose water before the approved test.</li>
        <li><strong>Commission in stages:</strong> prove trend direction against the approved reference, then establish averaging, alarm limits, resampling rules, and named operator actions before any automatic change is enabled.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to prove with plant records</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A validated trend can reduce the time between a filtration or dryer disturbance and a targeted investigation. It can help separate higher water load from a dryer-control problem, focus laboratory work on real excursions, and reveal whether a conservative drying margin is being applied more often than necessary. It does not establish a universal energy saving, guarantee powder flow, or replace mineralogical and finished-product testing.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Evaluate the result with plant data: slurry density and solids, filter-cake moisture, feed rate, dryer inlet and outlet conditions, fuel or electrical consumption, powder temperature, cooling-air condition, bulk density, particle size, dust-collection observations, laboratory values, rejected material, and customer-release results. That evidence gives production and quality teams a shared basis for deciding whether the measurement is improving dewatering, drying, finished-powder control, or calciner-feed consistency.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100NWX7.TXT">U.S. Environmental Protection Agency, Emission Factor Documentation for AP-42 Section 11.25: Clay Processing</SourceLink>. Process description for filtering, dewatering, drying and calcination, plus documented kaolin spray-dryer test conditions.</li>
        <li><SourceLink href="https://store.astm.org/d0280-01r23.html">ASTM D280-01(2023), Standard Test Methods for Hygroscopic Moisture (and Other Matter Volatile Under the Test Conditions) in Pigments</SourceLink>. Scope and terminology for defining an appropriate laboratory comparator.</li>
        <li><SourceLink href="https://www.buchi.com/en/knowledge/applications/kaolin">B&uuml;chi, Spray Drying of Kaolin</SourceLink>. Application context for kaolin in ceramics, paper, and construction materials.</li>
        <li><SourceLink href="https://www.tandfonline.com/doi/full/10.1080/07373937.2024.2392628">Zhao et al. (2024), Drying Technology: Prediction model of moisture content in spray drying of ceramic slurry</SourceLink>. Peer-reviewed context that final moisture affects processing, product quality, and process energy consumption.</li>
      </ul>
    </>
  );
}

function PaddyRiceDryingMoistureArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Define the moisture decision before specifying the instrument</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Paddy rice arrives at the drying section in a condition that is unsuitable for stable storage, not as a finished milling material. The International Rice Research Institute (IRRI) says harvested rice can contain up to 25% moisture and advises drying paddy within 12–24 hours after cutting to limit quality deterioration. Its published guidance lists 14% or less for storage lasting weeks to a few months, 13% or less for 8–12 months, and 12% or less for seed storage; it also says to maintain 14% moisture when drying for milling. <SourceLink href="https://www.knowledgebank.irri.org/step-by-step-production/postharvest/drying">IRRI&apos;s drying guidance</SourceLink> is useful operating context, not a universal specification: the accepted value still depends on variety, market, storage time, local climate, process configuration, contractual requirements, and the plant&apos;s quality plan.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        That distinction changes the measurement project. A dryer-discharge signal supports a dryer decision; a silo-reclaim signal describes the condition after handling and possible rewetting; and a mill-intake result may be used to manage milling readiness. They should not be treated as interchangeable. IRRI&apos;s service laboratory describes 12–14% as the ideal moisture range for its head-rice-yield procedure, while its drying material cautions against mixing grain held at different moisture contents because cracking can result. <SourceLink href="https://isl.irri.org/services/rice-plant-grain-and-soil-physico-chemical-analyses/hry">Its head-rice-yield procedure</SourceLink> reinforces a practical point: moisture control needs to be linked to the product decision, not merely displayed as a number.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: average moisture can hide a non-uniform dryer bed</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A batch or continuous-flow dryer can produce a useful average result while still carrying zones with different grain condition. Feed-rate changes, uneven grain depth, air distribution, inlet temperature, recirculation pattern, fines, foreign material, and changing incoming moisture can all affect what reaches the discharge. A single grab sample may miss a short wet excursion, while a reading taken at a conveyor edge can misrepresent the average product stream. The online measurement point must therefore represent the grain involved in the operating action.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Quantifying the water load helps put the trend in context. As an illustration, 20 t/h of paddy at 22% wet-basis moisture contains 15.6 t/h of dry solids. If those dry solids leave at 14% wet-basis moisture, the product flow is about 18.14 t/h, so the dryer has removed about 1.86 t/h of water. This is a mass-balance example, not a recommended setpoint or dryer rating. It shows why a two-percentage-point feed change can be operationally important at commercial throughput, and why the moisture trend should be reviewed together with wet-feed rate and dryer conditions.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where clean paddy forms a stable, exposed layer on a discharge conveyor, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> for rapid, surface-oriented trend measurement. The application needs repeatable grain coverage, controlled sensor distance, limited steam and dust interference, a clean optical path, and a calibration set that includes the actual varieties, temperature range, moisture range, degree of cleaning, and presentation seen on the line. The U.S. Department of Agriculture notes that NIR measurement depends on a calibration database that matches the material being measured; a model built only on a different type of rice can give a poor result. <SourceLink href="https://agresearchmag.ars.usda.gov/1998/aug/rice/">USDA Agricultural Research Service&apos;s rice NIR overview</SourceLink> provides that calibration caution.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the required decision is based on moisture through a deeper, changing grain bed or a chute stream, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link>. A bulk-stream approach can be more representative when loading and layer depth vary beyond what a surface-oriented reading can describe. Bed-depth or mass-flow compensation, grain temperature, density variation, metal clearance, dust, vibration, service access, and the time from sensor to control response all belong in the site survey. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online moisture measurement technology overview</Link> explains why material presentation and required sampling volume should guide this choice.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Place the measurement where it supports a named response</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Receiving or pre-cleaning conveyor:</strong> trend incoming paddy variation and calculate the evaporative load before drying; use a representative point after major contamination and segregation have been addressed.</li>
        <li><strong>Dryer discharge:</strong> support dryer-air, feed-rate, recirculation, or residence-time decisions before grain enters cooling or storage. Allow sufficient transport time for a verified response.</li>
        <li><strong>After cooling, before the storage silo:</strong> confirm the condition that is actually sent to storage and help distinguish drying variation from cooling or ambient-humidity effects.</li>
        <li><strong>Silo reclaim or mill intake:</strong> use a separate verification point if storage, blending, or transfer time can change the grain condition. Do not use it to diagnose a dryer event that occurred many hours earlier.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        During the survey, document grain variety and lot mixing, incoming moisture and temperature, cleaner and destoner location, belt speed, bed depth, conveyor coverage, recirculation, ambient humidity, dust extraction, optical-window cleaning, sample access, storage residence time, and the exact PLC or operator response expected from a deviation. For wider food-process measurement considerations, see ALZRO&apos;s <Link href="/industries/grain-noodle-processing" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">grain and noodle processing application page</Link>.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and verification: establish a traceable grain reference</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Agree the reference method, sampling protocol, reporting basis, sample preparation, and acceptable comparison before fitting the online model. For U.S. official grain inspection, the USDA Agricultural Marketing Service identifies the air oven as the reference method for moisture in grains and oilseeds, and explains that the reference laboratory supports field moisture-meter calibration. <SourceLink href="https://www.ams.usda.gov/services/fgis/standardization/reference-methods">USDA AMS reference-method guidance</SourceLink> is a useful model for the principle: the rapid online result must be traceable to an agreed laboratory truth. It does not replace the method or commercial grading rules applicable at a particular mill or country.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Time-align paired data:</strong> record grain travel time from sensor to sampler, dryer and cooler residence time, sample time, and laboratory result so one material state is compared with another.</li>
        <li><strong>Include normal variation:</strong> build and test the model across expected lots, varieties, temperatures, initial moisture levels, grain presentation, throughput, and genuine excursions—not only stable production.</li>
        <li><strong>Protect sample integrity:</strong> collect representative increments, seal and identify samples promptly, and avoid allowing a hot or humid sample to gain or lose water before the approved test.</li>
        <li><strong>Commission in stages:</strong> first prove repeatable trend direction, then define averaging, alarm rules, resampling steps, and named responses before enabling automatic dryer changes.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to demonstrate with plant data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A validated online trend can shorten the interval between a changed incoming lot or dryer disturbance and a targeted check. It can help the team direct laboratory samples to real excursions, separate an incoming-water-load change from a dryer-control issue, and avoid running with an unnecessarily wide drying margin. It does not by itself guarantee head-rice yield, prevent every storage problem, or prove a fixed energy saving.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Measure the outcome with the plant&apos;s own records: paired online and reference values, feed rate, incoming and discharge moisture, grain and air temperatures, fuel or electrical use, recirculation, cooling conditions, storage observations, broken-rice and head-rice-yield results, and customer or grading outcomes. This creates the evidence needed to decide whether the new measurement is improving dryer control, storage readiness, milling performance, or all three.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.knowledgebank.irri.org/step-by-step-production/postharvest/drying">International Rice Research Institute, Rice Knowledge Bank: Drying</SourceLink>. Harvest moisture, drying timing, storage-duration moisture context, milling guidance, and rewetting caution.</li>
        <li><SourceLink href="https://isl.irri.org/services/rice-plant-grain-and-soil-physico-chemical-analyses/hry">International Rice Research Institute, Service Laboratories: Head Rice Yield</SourceLink>. Definition of head rice yield and 12–14% moisture context for the stated procedure.</li>
        <li><SourceLink href="https://www.ams.usda.gov/services/fgis/standardization/reference-methods">U.S. Department of Agriculture, Agricultural Marketing Service: Reference Methods</SourceLink>. Air-oven reference-method and field-instrument calibration context for grain moisture.</li>
        <li><SourceLink href="https://agresearchmag.ars.usda.gov/1998/aug/rice/">U.S. Department of Agriculture, Agricultural Research Service: Rice and Near-Infrared Analysis</SourceLink>. NIR calibration and matching-material context.</li>
      </ul>
    </>
  );
}

function CocoaPowderMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Define the finished-product decision before selecting a moisture target</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Cocoa powder is made by transforming cocoa cake into powder; it is not the same process state as fermented cocoa beans, nibs, or cocoa liquor. The <SourceLink href="https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&amp;url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FStandards%252FCXS%2B105-1981%252FCXS_105e.pdf">Codex standard for cocoa powders</SourceLink> defines the product categories, while the International Cocoa Organization describes drying beans from about 60% to about 7.5% moisture before storage and shipment. Those bean figures are useful upstream context, but they are not a finished-cocoa-powder setpoint. The release limit for a powder line should come from the product specification, cocoa-butter level, alkalisation and processing route, destination-market rules, packaging design, shelf-life validation, and the plant&apos;s approved quality plan.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        This distinction matters because moisture is both a mass-balance variable and a quality signal. At 10 t/h, a change from 4.0% to 4.5% moisture at a constant wet throughput changes the water carried with product by about 50 kg/h. That calculation is an illustration, not a recommended control band: it shows why a small percentage change can be meaningful to a cooling, packing, or quality team. The practical question is whether the observed change represents cocoa cake leaving the mill, powder after cooling and sifting, or powder actually entering the pack.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: a hygroscopic powder can change after the process step you are trying to control</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The Food and Agriculture Organization notes that cocoa powder is hygroscopic and should be protected from moisture pickup, especially in humid climates. <SourceLink href="https://www.fao.org/4/x0560e/x0560e12.htm">Its cocoa-processing guide</SourceLink> specifically recommends sealed packaging. That makes the period after milling important: powder temperature, cooling time, ambient humidity, pneumatic conveying air, sieve and hopper residence time, leakage, and packing delay can all change the relationship between a process reading and a retained finished-product sample.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Water activity is not interchangeable with moisture content, but it is a useful companion in a hygroscopic-powder quality plan. A U.S. Food and Drug Administration study of its cocoa-powder in-house reference material found that its mass equilibrated with surrounding relative humidity and reported an estimated 0.7% standard uncertainty for immediate mass measurement over 15%–50% relative humidity. <SourceLink href="https://pubmed.ncbi.nlm.nih.gov/23942587/">That study</SourceLink> concerns a laboratory reference material, not an operating specification for commercial powder; it nevertheless reinforces the need to protect samples, record ambient conditions, and avoid comparing a hot online trend with a moisture-gained laboratory sample.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        On a clean, consistently presented cocoa-powder stream, assess a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> for rapid trend measurement. The optical path needs a stable powder surface or a suitable viewing arrangement, repeatable sensor distance, controlled background, limited dust or steam interference, and access to clean the window. Near-infrared feasibility is supported by a peer-reviewed study of 100 cocoa-powder samples: its NIR moisture model covered 1.60%–7.80% moisture, with R² of 0.94 and relative cross-validation error of 5.2%. <SourceLink href="https://www.sciencedirect.com/science/article/pii/S0003267007013955/pdfft?md5=42963c99765dbf56f488daa1b0714983&amp;pid=1-s2.0-S0003267007013955-main.pdf">The study</SourceLink> is evidence that cocoa-powder NIR models can work; it is not an accuracy promise for a production installation.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        If the required control value is an average through a deeper or variable bulk layer, evaluate a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link> during the site survey. A bulk-stream measurement can better match a transfer conveyor or chute when bed depth changes, but the plant must still establish a product-specific model at the relatively low moisture values common in powder applications. Compare the actual material presentation, powder depth, flow rate, cocoa-butter level, particle-size distribution, temperature, metal clearance, dust control, and control decision rather than selecting a technology from a generic accuracy figure. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">technology overview</Link> explains why the measurement volume and installation geometry matter.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Place the instrument where an operator can make a named decision</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Mill or classifier discharge:</strong> use a protected, representative point to see changes caused by cake feed, milling heat, or mill operating conditions. Treat this as an upstream process trend, not proof of packed-product moisture.</li>
        <li><strong>After cooling and sifting, before the packer surge hopper:</strong> this is usually the most actionable finished-stream point when the plant needs to investigate cooling, conveying, or ambient-humidity pickup before a large amount is packed.</li>
        <li><strong>At bulk-loadout or bagging feed:</strong> use this as a final verification trend when the transfer from the cooler to packing can introduce delay, blending, or humidity exposure. Do not use it alone to diagnose a milling event that occurred much earlier.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A site survey should document natural versus alkalised product, fat range, particle-size distribution, line temperature, belt or chute geometry, powder depth, material velocity, pneumatic-air condition, dust extraction, window-cleaning access, nearby vibration, sample access, sample travel time, and the exact response expected after an alarm. For food-powder measurement context, see ALZRO&apos;s <Link href="/industries/grain-noodle-processing" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">grain and noodle processing page</Link>.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and verification: make the online value traceable to the approved comparator</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Agree the laboratory comparator before collecting calibration data. The Codex Committee on Methods of Analysis and Sampling&apos;s 2025 report lists IOCCC ICA No. 26 and AOAC 977.10 (Karl Fischer) for moisture determined as water in cocoa powders and dry cocoa-sugar mixtures. <SourceLink href="https://www.fao.org/fao-who-codexalimentarius/sh-proxy/tr/?lnk=1&amp;url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FMeetings%252FCX-715-44%252FREPORT%252FREP25_MASs.pdf">The report</SourceLink> provides method-selection context; the plant should use the version, scope, and method named in its applicable specification or contract. A loss-on-drying result and a Karl Fischer result need not be assumed interchangeable without a documented comparison.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Sample the same material state:</strong> time-align every retained sample with sensor-to-sampler travel and hopper residence time. Seal, identify, and analyse samples promptly to limit moisture exchange.</li>
        <li><strong>Cover real formulation variation:</strong> include natural and alkalised grades where relevant, expected fat and particle-size ranges, warm and cooled product, ordinary production, and genuine high/low excursions. Do not build a model only on one stable campaign.</li>
        <li><strong>Prove the trend before automation:</strong> first establish repeatability and bias against the agreed reference, then set averaging, alarms, resampling rules, and named operator actions before sending the signal to a control loop.</li>
        <li><strong>Revalidate after meaningful change:</strong> review the model after a change in cake source, pressing route, alkalisation, mill/classifier settings, cooling airflow, package route, or reference method.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to prove with plant data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A validated online trend can shorten the time between a cooling, conveying, or ambient-condition change and a targeted check. It can help the team separate a milling event from downstream moisture pickup, focus laboratory work on excursions, and avoid running a cooling or drying margin that is wider than the product needs. It does not by itself demonstrate improved shelf life, prevent every agglomeration event, or prove a fixed energy saving.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Track the outcome with the plant&apos;s own paired online and reference results, powder and ambient temperature, relative humidity, cooling-air condition, throughput, bagging delay, package seal checks, caking or flow observations, rework, quality holds, and energy records. That evidence is the appropriate basis for deciding whether the measurement is improving milling control, post-cooling stability, packing readiness, or all three.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&amp;url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FStandards%252FCXS%2B105-1981%252FCXS_105e.pdf">Codex Alimentarius, CXS 105-1981: Standard for Cocoa Powders (Cocoas) and Dry Mixtures of Cocoa and Sugars</SourceLink>. Product-definition and food-hygiene context.</li>
        <li><SourceLink href="https://www.icco.org/harvesting-post-harvest-new/">International Cocoa Organization, Harvesting and Post-harvest Processing</SourceLink>. Cocoa-bean drying context and the stated reduction from about 60% to about 7.5% moisture.</li>
        <li><SourceLink href="https://www.fao.org/4/x0560e/x0560e12.htm">Food and Agriculture Organization, Small-scale Food Processing: Cocoa Products</SourceLink>. Cocoa-powder hygroscopicity and sealed-packaging context.</li>
        <li><SourceLink href="https://www.sciencedirect.com/science/article/pii/S0003267007013955/pdfft?md5=42963c99765dbf56f488daa1b0714983&amp;pid=1-s2.0-S0003267007013955-main.pdf">Veselá et al. (2007), Analytica Chimica Acta</SourceLink>. NIR/FTIR analysis of fat, nitrogen, and moisture in 100 cocoa-powder samples.</li>
        <li><SourceLink href="https://pubmed.ncbi.nlm.nih.gov/23942587/">Koeberl et al. (2013), Journal of AOAC International</SourceLink>. Water-activity and relative-humidity behavior of FDA cocoa-powder reference material.</li>
        <li><SourceLink href="https://www.fao.org/fao-who-codexalimentarius/sh-proxy/tr/?lnk=1&amp;url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FMeetings%252FCX-715-44%252FREPORT%252FREP25_MASs.pdf">Codex Committee on Methods of Analysis and Sampling, REP25/MAS</SourceLink>. Listed moisture-method context for cocoa powders and dry cocoa-sugar mixtures.</li>
      </ul>
    </>
  );
}

function DextrinMoistureControlArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Treat moisture as a conversion variable, not only a finished-powder result</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Dextrin is a modified starch made by controlled fragmentation, and the water condition of the starch can influence the conversion itself. A United States Department of Agriculture technical petition describes a conventional sequence of acidification, pre-drying, dextrinization, and cooling. In that description, temperature, pH, and moisture determine product properties; it gives a pre-drying range of about 1% to 5% moisture and a conversion temperature range of 95°C to 195°C. <SourceLink href="https://www.ams.usda.gov/sites/default/files/media/Dextrin%202007%20Petition.pdf">The petition&apos;s process description</SourceLink> is useful technical context, not a universal recipe or product specification.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        That distinction matters on a production line. A moisture trend before conversion is a process-input signal: it can help interpret the thermal history and repeatability of a particular grade. A reading after cooling or at the packer is a finished-condition signal: it can reveal drying drift or moisture pickup. Both can be valuable, but they should not be compared as though they represent the same material state or make the same operating decision.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Why one generic moisture target is the wrong starting point</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Dextrin is sold into different applications and can be made from different starch sources. FAO/JECFA&apos;s discussion of dextrin roasted starch describes dry-heat treatment with hydrochloric or orthophosphoric acid, notes minor fragmentation, and states that the article of commerce may be further specified for loss on drying, sulfated ash, protein, and fat. <SourceLink href="https://www.fao.org/fileadmin/user_upload/agns/pdf/jecfa/2015_02_22_Modified_Starches.pdf">That specification context</SourceLink> is a practical reminder that the moisture requirement belongs to the relevant grade, contract, market, and validated test method—not to a copied instrument setpoint.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Before selecting a sensor range or alarm, define the result name and its basis. Is the line controlling wet-basis moisture, loss on drying, or water measured by a particular method? Is the reference taken after conversion, after cooling, or after a packaging hold? Does the customer specification include all volatile loss under its stated test conditions, rather than water alone? Put those answers in the calibration plan. This avoids the common error of presenting a fast online trend as interchangeable with a release test that measures a differently prepared sample by a different method.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: process state changes from reactor to bag</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Acidification and pre-drying:</strong> water is intentionally introduced with the acid solution, while feed starch, acid dose, mixer distribution, residence time, and heat transfer determine how uniform the pre-dried material becomes. This point is about reproducible conversion conditions, not finished-goods release.</li>
        <li><strong>Dextrinization:</strong> the material experiences thermal conversion. A moisture change here must be read alongside temperature, residence time, pH or acid addition, grade, and the intended functional properties. A moisture number alone does not confirm degree of conversion or viscosity.</li>
        <li><strong>Cooling and screening:</strong> hot powder can continue to lose heat and exchange moisture with air. Fines, particle size, conveying velocity, dust extraction, and hopper residence can change the surface presented to a sensor and the sample collected by quality control.</li>
        <li><strong>Packaging and storage:</strong> an open transfer, a humid filling room, or a long packaging-buffer residence can make the packed condition differ from the dryer or cooler discharge. Locate a measurement where it can distinguish a thermal-process change from downstream pickup.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Each change in product grade should be visible in the data model. Corn, tapioca, potato, or wheat starch bases; different acid treatments; colour grades; and changes in particle size or bulk density can alter the relation between a sensor response and the approved reference result. A calibration built on one product state should not silently become the release model for every other grade.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Choose the online measurement point by the action it enables</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>After pre-drying, before the converter:</strong> use this point to detect shifts in conditioned feed and support review of feed rate, heating, or acidification consistency. Protect the installation from hot dust, vibration, and changing powder presentation.</li>
        <li><strong>At final dryer or cooler discharge:</strong> use this point for the earliest practical view of residual-moisture direction before the product reaches storage. Record product temperature and transport delay so operators understand which upstream adjustment can still affect the reading.</li>
        <li><strong>On a stable screw or belt between cooling and packing:</strong> use this position when the operating question is whether the material approaching packaging remains within its approved process window. It can also reveal downstream moisture pickup when compared with an upstream trend.</li>
        <li><strong>At the packing buffer:</strong> use this as a final-condition trend and sample-investigation trigger. Do not assume it represents the conversion zone if silo residence, blending, or ambient exposure lie between the two.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Write the response beside the location. For example, a sustained high pre-converter trend might prompt review of acidification, pre-dryer duty, or feed rate; a final-transfer shift might trigger a cooler, dust-extraction, or room-humidity check and a reference sample. A value with no agreed response, sampling rule, or process-delay estimate is useful observation data, but it is not yet a control variable.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach: start with material presentation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a consistently spread, visible powder layer or a stable inspection window, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link>. It is a practical option for a rapid surface-trend signal when the optical path is clean, the stand-off is repeatable, and product coverage is stable. In a dusty dextrin line, purging, window cleaning, vibration control, and an installation that avoids intermittent empty flights or screw gaps may matter as much as the analyzer specification.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where the operating decision depends on the average condition through a deeper, denser, or changing bed, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link> with appropriate loading compensation and geometry. Review material depth, mass flow, belt coverage, bulk-density variation, metal clearances, temperature, and access for representative samples. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">moisture-measurement technology overview</Link> explains why exposed-surface optical and through-layer microwave methods answer different measurement problems.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a production-line review, combine the sensor choice with the relevant <Link href="/industries/starch-corn-processing" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">starch and corn-processing application context</Link>: grade range, moisture range, particle size, conveyor or screw layout, product temperature, target response time, dust classification, and the exact decision the team wants the signal to improve.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration: build the online-to-reference relationship deliberately</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A reference method must be stated before calibration begins. The Corn Refiners Association&apos;s D-38 dextrin method describes a vacuum-oven procedure using about 5 g of sample at 120°C, at no more than 100 torr, for four hours; it also notes that substituting gravity-convection or forced-draft ovens generally changes moisture values by 0.1 to 0.3 percentage points. <SourceLink href="https://corn.org/wp-content/uploads/2009/12/D-38.pdf">The method document</SourceLink> is strong evidence that method, sample preparation, and equipment configuration can matter at the same order as a tight process-control band. Use the customer-approved method where it differs.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Define the comparator:</strong> name the method, reporting basis, product grade, sample mass, grinding requirement, container, sealing approach, and maximum time to analysis. If the approved test is loss on drying, do not casually label it “water” without confirming the method&apos;s scope.</li>
        <li><strong>Time-match the samples:</strong> take reference increments from the same moving stream and align them with residence time, sensor averaging, transfer delay, and any cooler or buffer between the analyzer and sampler.</li>
        <li><strong>Cover genuine variation:</strong> include the expected grade mix, low and high operating conditions, seasonal humidity, temperatures, particle sizes, densities, and rates. Do not make a model only from steady, ideal production.</li>
        <li><strong>Commission in stages:</strong> first establish safe, repeatable installation and trend direction; then verify the relationship to the reference method; then set averaging, alarms, sample investigations, and named operator responses. Consider advisory or automatic control only after repeatability has been demonstrated across normal production variation.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Prove quality and energy benefits with plant evidence</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A continuous signal can reduce the delay between a process shift and a targeted investigation. It can help an operating team separate conditioned-feed variability, dryer or cooler behaviour, and downstream pickup; direct laboratory work toward real excursions; and avoid unnecessary drying when product is already at the validated condition. It does not by itself prove a fixed energy saving, a functional-property result, or a commercial release value.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Evaluate results using paired online and reference values together with feed rate, air temperature and humidity, product temperature, residence-time proxy, dust-collector condition, grade, packaging-room humidity, and customer quality results such as viscosity or solubility where relevant. That record gives engineers the evidence to connect a moisture signal to the operating action it was intended to support.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.ams.usda.gov/sites/default/files/media/Dextrin%202007%20Petition.pdf">USDA technical petition, Dextrin (2007)</SourceLink>. Process description for acidification, pre-drying, dextrinization, cooling, and the cited 1%–5% pre-drying context.</li>
        <li><SourceLink href="https://www.fao.org/fileadmin/user_upload/agns/pdf/jecfa/2015_02_22_Modified_Starches.pdf">FAO/JECFA, Modified Starches: Dextrin Roasted Starch</SourceLink>. Definition, permitted treatment context, and the fact that commercial material may be further specified for loss on drying.</li>
        <li><SourceLink href="https://corn.org/wp-content/uploads/2009/12/D-38.pdf">Corn Refiners Association, D-38 Dextrin Analysis: Moisture (Oven)</SourceLink>. Vacuum-oven procedure and the stated 0.1–0.3 percentage-point method difference when other oven types are substituted.</li>
        <li><SourceLink href="https://www.iso.org/committee/50564/x/catalogue/">ISO/TC 93 catalogue: Starch, including derivatives and by-products</SourceLink>. Current catalogue context for ISO 1666:1996 starch moisture by oven drying and ISO 5381:1983 water content in starch hydrolysis products by modified Karl Fischer method.</li>
      </ul>
    </>
  );
}

function GreenPetroleumCokeMoistureArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Start by separating commercial gross moisture from the kiln-control question</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Green petroleum coke is a moving bulk solid whose moisture can matter for more than one reason. For purchase and sale, the relevant question may be the agreed gross-moisture result on a lot. ASTM D4931-23 states that moisture adds mass to green petroleum coke and that its purchase and sale are conducted on a dry basis. <SourceLink href="https://store.astm.org/d4931-23.html">The active ASTM listing</SourceLink> also makes an important sampling point: when free water is present, obtaining a representative sample becomes more difficult. That commercial or release result should not be casually substituted with a live process trend.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        At the calciner, the operating question is different: how much water is arriving at a particular feed point, how quickly is that load changing, and is there enough time to adjust the process safely? A South Coast AQMD calciner process description explains that dried green coke enters the high end of a rotary kiln and moves counter-current to hot combustion air to drive off moisture, impurities, and hydrocarbons. Its documented facility has approximately one hour of kiln residence time. <SourceLink href="https://www.aqmd.gov/docs/default-source/rule-book/Proposed-Rules/1109.1/pdsr_pr-1109-1_75_day.pdf?sfvrsn=aca1ad61_6">That regulatory process description</SourceLink> is one operating example, not a universal residence time or moisture target, but it shows why a feed-moisture disturbance needs to be detected upstream rather than discovered only in a later laboratory result.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">The measurement challenge: rain, particle size, segregation, and water are not the same variable</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The coke presented to an instrument can change with stockpile exposure, spraying or wash water, drainage, rail or truck unloading, crushing, screening, recirculation, belt loading, fines generation, and transfer-point segregation. A wet surface on a coarse lump stream may not represent the average water carried by a deeper bed; a fine-rich zone can also present a different surface area and density than the nominal blend. ASTM D5709 notes that particle-size distribution is significant because physical characteristics including bulk density and surface area are related to it. <SourceLink href="https://store.astm.org/d5709-22.html">The ASTM D5709 summary</SourceLink> is therefore useful context for deciding whether a surface measurement or a through-layer measurement can represent the operating decision.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Define the water result precisely before specifying equipment. ASTM D4931 covers gross moisture in green petroleum coke and includes a preparation procedure for samples containing free water; it does not turn every site&apos;s process signal into a contractual measurement. For calcined or other high-temperature coke products, ISO 579:2013 specifies total-moisture determination and was confirmed by ISO in 2025. <SourceLink href="https://www.iso.org/standard/62608.html">The ISO record</SourceLink> should be used only where its scope matches the product and agreement. Record the relevant standard or approved local method, reporting basis, sampling plan, sample sealing, laboratory timing, and the product state to which each result applies.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Choose the online point by the action it enables</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Receiving or stockpile reclaim:</strong> use this point to make rain exposure, lot changes, or reclaiming conditions visible before they become a kiln-feed disturbance. It is useful for feed planning, but may be too early to represent the final blended feed.</li>
        <li><strong>After crushing and screening:</strong> use a stable, representative conveyor where a change in moisture, fines, or bed presentation can be interpreted alongside the intended calciner feed. This is often a practical place for a control-oriented trend.</li>
        <li><strong>Immediately before the kiln or surge bin:</strong> use this point when the decision is feed-rate, thermal-input, or laboratory-verification action. Check that silo residence, segregation, and any final blending do not disconnect the reading from the material actually entering the kiln.</li>
        <li><strong>After calcination and cooling:</strong> treat this as a separate product-condition or handling trend. It should not be used to retrospectively assume what the green-coke feed moisture was, particularly where quenching or dust-control treatment occurs.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Map each location to a named response. A wetter reclaimed-coke trend might trigger a stockpile, drainage, or blending review; a kiln-feed shift might prompt verification of feed rate, kiln thermal conditions, gas flow, or a targeted reference sample. A display that does not have an agreed response and a known transport delay is data, not control.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommended instrumentation approach: match the sensing geometry to the coke bed</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For a shallow, consistently spread and exposed coke layer, evaluate a non-contact <Link href="/products/online-nir-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online NIR moisture analyzer</Link> for rapid surface-trend measurement. It needs repeatable belt coverage, a controlled stand-off distance, a clean optical path, and calibration samples taken from the same moving stream. Large lumps, gaps, changing fines content, steam, dust, or a wet surface over a dry bulk can make an optical surface signal less representative of the average feed condition.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        When the decision depends on moisture through a deeper or changing bulk layer, assess a <Link href="/products/microwave-moisture-system" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">microwave moisture measurement system</Link> with a suitable through-layer geometry and loading compensation. Review bed-depth range, belt coverage, mass flow, particle size, bulk density, metal clearances, dust, temperature, vibration, and safe access. The correct choice follows the material presentation and the process decision; it is not established by a single brochure accuracy number. ALZRO&apos;s <Link href="/technology" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">moisture-measurement technology overview</Link> explains the practical distinction between exposed-surface optical measurement and bulk through-layer measurement.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Calibration and installation: protect the connection to the approved reference</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Write the reference plan first:</strong> specify the approved method, result name, moisture basis, lot definition, number and location of increments, sample mass, sealing method, and maximum delay to analysis. Keep contractual sampling distinct from routine process calibration unless both parties have agreed otherwise.</li>
        <li><strong>Time-match every pair:</strong> collect laboratory samples from the same material stream and align them with belt speed, sensor averaging, transfer time, crusher or screen residence, and sample handling. A sample collected after a bin or during different weather exposure may not be a valid comparator.</li>
        <li><strong>Represent the real operating envelope:</strong> include dry and wet incoming lots, expected size distributions, fines levels, bed depths, throughput, temperature, stockpile conditions, and genuine process excursions. A model developed on one dry campaign cannot be assumed to remain valid after rain or a feed-source change.</li>
        <li><strong>Commission in stages:</strong> establish safe installation and repeatable trend direction first; then verify the relation to the agreed reference; then implement averaging, alarms, sample investigation, and named operating actions. Consider any advisory or closed-loop use only after performance across normal variation is demonstrated.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Quality and energy benefits to prove with plant data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Continuous feed-moisture data can shorten the time between a weather, handling, or feed change and a targeted investigation. Used with a disciplined sampling plan, it can help distinguish a material-condition issue from a thermal-process issue, direct laboratory work toward actual excursions, and reduce blind adjustment of kiln conditions. It does not itself establish a fixed fuel saving, calcined-coke quality improvement, or commercial moisture result.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Evaluate the business case with the line&apos;s own paired online and reference results, feed rate, kiln temperature and gas conditions, residence-time proxy, energy per tonne, particle-size distribution, product quality measures, stockpile-weather record, and quality-hold history. That evidence connects a moisture instrument to a specific operating decision while retaining the traceability needed for product and commercial testing.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://store.astm.org/d4931-23.html">ASTM D4931-23, Standard Test Method for Gross Moisture in Green Petroleum Coke</SourceLink>. Active-method scope and the importance of representative sampling where free water is present.</li>
        <li><SourceLink href="https://store.astm.org/d5709-22.html">ASTM D5709-22, Standard Test Method for Sieve Analysis of Petroleum Coke</SourceLink>. Particle-size context for bulk density, surface area, quality control, and process performance.</li>
        <li><SourceLink href="https://www.aqmd.gov/docs/default-source/rule-book/Proposed-Rules/1109.1/pdsr_pr-1109-1_75_day.pdf?sfvrsn=aca1ad61_6">South Coast AQMD, Petroleum Coke Calciner process description</SourceLink>. Regulatory description of green-coke calcination, cooling, and one facility&apos;s approximately one-hour kiln residence time.</li>
        <li><SourceLink href="https://www.iso.org/standard/62608.html">ISO 579:2013, Coke — Determination of total moisture</SourceLink>. Current (confirmed 2025) total-moisture method context for coke within its stated scope.</li>
      </ul>
    </>
  );
}

function HalogenSamplePreparationArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">The test portion is not the lot</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A halogen moisture analyzer reports the loss in mass from the portion placed on its pan under a defined heating program. The result can be useful only when that portion still represents the material and condition named in the decision. Eurachem&apos;s <SourceLink href="https://www.eurachem.org/images/stories/Guides/pdf/VaMPIS_2024_EN_v1.pdf">VaMPIS guidance</SourceLink> treats primary sampling, preservation, transport, storage, and physical preparation as parts of the measurement procedure—not external conveniences. Start by defining the measurand and reporting basis: for example, loss on drying on an as-received basis, not simply “moisture.” If a contract, regulation, customer specification, or validated procedure names a sampling or test method, keep that method in control.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        This is especially important for hygroscopic powders, warm material, volatile-containing products, blends that segregate, and material taken from a changing process stream. ASTM <SourceLink href="https://store.astm.org/d6403-99r20.html">D6403</SourceLink>, a material-specific oven method, notes that sampling should be done quickly enough to avoid moisture change and that particle size, specimen quantity, temperature, time, container shape, and oven type can influence mass loss. Those are not universal halogen settings; they are reminders to validate the complete material-specific procedure.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Write one chain from lot to pan</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Stage</th><th className="px-4 py-3 font-semibold">Control to define</th><th className="px-4 py-3 font-semibold">Question to answer before testing</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Sampling target</th><td className="border-t border-border px-4 py-4">Lot, package, silo, belt interval, or batch; required reporting basis and decision.</td><td className="border-t border-border px-4 py-4">What material condition must the reported value represent?</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Primary increments</th><td className="border-t border-border px-4 py-4">Location, timing, number, equipment, and safe pattern across expected heterogeneity.</td><td className="border-t border-border px-4 py-4">Could surface, fines, wet pockets, or segregated fractions dominate one grab?</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Preservation and transfer</th><td className="border-t border-border px-4 py-4">Container, seal, temperature condition, maximum hold time, label, and custody record.</td><td className="border-t border-border px-4 py-4">Can the material gain, lose, condense, evaporate, or separate before the test?</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Laboratory preparation</th><td className="border-t border-border px-4 py-4">Mixing, splitting, grinding, sieving, and their order; permitted equipment and clean-up.</td><td className="border-t border-border px-4 py-4">Does preparation change particle size, temperature, composition, or volatile loss?</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Test portion</th><td className="border-t border-border px-4 py-4">Mass, distribution on the pan, start time, replicates, and repeat rule.</td><td className="border-t border-border px-4 py-4">Is the portion within the validated method and evenly exposed to heating?</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The sampling procedure should name these controls rather than relying on “representative sample” as an instruction. Eurachem specifically lists the target, number of increments, transport container and conditions, preservation, physical preparation, final laboratory sample, and number of test portions among the information to document. If actual conditions require a departure from the plan, record the deviation and assess its effect on the result instead of silently treating the sample as equivalent.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Protect the sample before you improve the measurement</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The fastest way to make a precise-looking but misleading result is to leave a moisture-sensitive sample open while waiting for the test. The exact container and hold time depend on the product and approved method, but the decision should be intentional: use a suitable, clean, closed container; label it at collection; minimize uncontrolled headspace exposure; and avoid unnecessary temperature swings. NIST Handbook 44 requires measures to prevent condensation or moisture loss when a temperature change occurs between grain sampling and testing. Its grain-specific example is not a universal laboratory SOP, but the underlying risk—changing sample condition before measurement—applies broadly.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Hot process sample:</strong> do not assume cooling in an open scoop preserves the process state. Define whether the approved method requires a sealed cooling period, immediate test, or another controlled transfer.</li>
        <li><strong>Hygroscopic powder or granule:</strong> control exposure time and ambient conditions; transfer promptly and keep the lid closed except during the documented preparation steps.</li>
        <li><strong>Volatile-containing or reactive material:</strong> check whether loss on drying is even the required property. A thermal mass loss can include non-water volatiles or decomposition products.</li>
        <li><strong>Coarse or segregating material:</strong> avoid selecting only the top layer, fines, or visually wet pieces. Build the increment pattern around the known heterogeneity.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen moisture analyzer</Link> can provide rapid sample-based loss-on-drying data, but its speed does not recover a sample that has changed in transit. Where the requirement is specifically water rather than a defined thermal mass loss, review the material and method selection first; ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-vs-karl-fischer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen versus Karl Fischer guide</Link> explains that distinction.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Reduce a laboratory sample without changing what it represents</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        When the collected sample is larger than the analyzer portion, reduction is another measurement step. Mix or homogenize only in the way the material can tolerate, then use the documented splitter, quartering approach, or other reduction technique. Grinding, sieving, or milling can be necessary for a repeatable thermal response, yet each can also generate heat, expose fresh surface, lose fines, or redistribute moisture. For that reason, record the equipment, screen, duration, sequence, and maximum delay—not merely that a sample was “prepared.”
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        ASTM <SourceLink href="https://store.astm.org/d2654-22.html">D2654</SourceLink> describes this same issue in textile moisture testing: when a test specimen cannot be weighed immediately, intermediate compositing or subsampling can require controls to prevent moisture loss or gain. It also cautions that oven drying can lose volatile matter other than water. The standard is not a halogen-analyzer validation protocol, but it supports the engineering principle that sample handling and the analytical result are inseparable.
      </p>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li>Confirm that the original sample container, identification, and maximum hold time are still acceptable.</li>
        <li>Mix or otherwise homogenize only as the material procedure permits; do not create a new bias by discarding a visible fraction.</li>
        <li>Reduce to a workable laboratory sample using the defined equipment and sequence, preserving a retained portion when the quality system requires it.</li>
        <li>Prepare the test portion at the stated mass and distribute it as the validated method requires so heating is repeatable.</li>
        <li>Start the program promptly, record the method revision and any deviation, and apply the documented repeat or investigation rule rather than retesting until a preferred value appears.</li>
      </ol>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Choose the sample plan by the decision, not by convenience</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A release or customer-conformance decision usually needs the sample plan named by the governing method or quality system. A routine incoming check may use a different, justified plan. A process-control check may need timed increments that capture variation across a shift. Do not use a small, convenient laboratory test portion to answer a larger question than the plan supports. Eurachem&apos;s sampling guidance recommends setting the number of increments, locations, transport conditions, and physical preparation around the heterogeneity of the sampling target and the purpose of the measurement.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For online-system calibration or verification, the laboratory portion must describe the same material interval as the sensor value. Pair the sample point, time window, transport delay, and online average before comparing numbers. A laboratory test is not a substitute for a continuous measurement, and a process trend is not a substitute for a controlled test portion. The <Link href="/blog/online-moisture-analyzer-reference-sampling-plan" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online moisture reference sampling plan</Link> gives the companion workflow for those paired measurements.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">A practical pre-test checklist</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li>The required property, reporting basis, decision, and approved method are known.</li>
        <li>The collection point and increments are suitable for the lot or process interval being reported.</li>
        <li>Container, seal, hold time, temperature condition, sample ID, and collection time are documented.</li>
        <li>Any mixing, reduction, milling, or sieving follows the written method and is completed without an unexplained delay.</li>
        <li>The analyzer program, test mass, pan preparation, sample distribution, and repeat criteria match the controlled procedure.</li>
        <li>Any departure, abnormal sample condition, or disagreement is recorded and assessed before the result supports a quality decision.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Create a one-page handling instruction that follows the material from collection through the analyzer start button. Define the target, increments, container, preservation, maximum hold time, reduction method, test mass, and action for deviations; then demonstrate that the procedure is fit for the material and decision. Keep the result described as loss on drying unless a separate, suitable water method proves otherwise. For a combined laboratory and process workflow, request a <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sample and method evaluation</Link> with the material, current procedure, expected range, and intended use of the result.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.eurachem.org/images/stories/Guides/pdf/VaMPIS_2024_EN_v1.pdf">Eurachem/EUROLAB/CITAC/Nordtest/AMC, Validation of Measurement Procedures that Include Sampling (VaMPIS), 2024</SourceLink>. Guidance on defining and validating sampling, preservation, transport, and physical preparation as parts of a measurement procedure.</li>
        <li><SourceLink href="https://store.astm.org/d6403-99r20.html">ASTM D6403-99(2020), Determining Moisture in Raw and Spent Materials</SourceLink>. Material-specific example of moisture change during sampling and variables that influence thermal mass loss.</li>
        <li><SourceLink href="https://store.astm.org/d2654-22.html">ASTM D2654-22, Moisture in Textiles</SourceLink>. Material-specific example covering intermediate sample handling, moisture gain or loss, and non-water volatile loss in oven drying.</li>
        <li><SourceLink href="https://nvlpubs.nist.gov/nistpubs/hb/2018/NIST.HB.44-2018.pdf">NIST Handbook 44, Section 5.56</SourceLink>. Grain-sample integrity requirements relevant to managing condensation and moisture loss during temperature change; apply only with a material-appropriate procedure.</li>
      </ul>
    </>
  );
}

function HalogenDataIntegrityArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">A result is defensible only when its route can be reconstructed</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A halogen analyzer display is only one part of a loss-on-drying result. To support a quality decision, the laboratory should be able to connect the displayed or exported value to the sample identity and condition, approved method revision, analyzer and operator, original output, instrument-status evidence, any calculation or transcription, review, and any deviation or repeat. NIST explains that metrological traceability belongs to a measurement <em>result</em>, not to an instrument or laboratory, and that the provider must document the measurement system and the chain of calibrations used for a traceability claim. <SourceLink href="https://www.nist.gov/metrology/metrological-traceability">Its guidance</SourceLink> is metrology context, not a claim that every loss-on-drying result is SI-traceable.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        This is a practical record-design guide for industrial and quality-control laboratories. It does not impose pharmaceutical GMP or electronic-record rules on other sectors. If a product specification, customer agreement, accreditation scope, or regulation names a method, record format, retention period, or approval process, that requirement takes priority. A complete record also cannot prove that the lost mass was water, that the test portion represented a larger lot, or that a method is fit for a new material.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Record the measurement event, not just the final percentage</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Record layer</th><th className="px-4 py-3 font-semibold">Evidence to retain</th><th className="px-4 py-3 font-semibold">Question it answers</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Sample and decision</th><td className="border-t border-border px-4 py-4">Sample or lot ID, collection point and time where relevant, material state, requested property and basis, specification or intended use.</td><td className="border-t border-border px-4 py-4">What material and decision does this result describe?</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Controlled method</th><td className="border-t border-border px-4 py-4">Procedure ID and revision, sample mass or range, preparation, heating programme, endpoint, calculation, units, and repeat rule.</td><td className="border-t border-border px-4 py-4">Which exact procedure generated the value?</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Original observation</th><td className="border-t border-border px-4 py-4">Analyzer ID, operator, start and completion time, original printout or electronic output, raw mass-loss result, and any instrument message.</td><td className="border-t border-border px-4 py-4">Can the reported number be traced back to what the instrument produced?</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Measurement status</th><td className="border-t border-border px-4 py-4">Relevant balance, heating, or whole-system check status; reference-material or calibration records where the laboratory makes such claims.</td><td className="border-t border-border px-4 py-4">Was the measurement system under the planned controls?</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Review and exceptions</th><td className="border-t border-border px-4 py-4">Reviewer, decision, correction or transcription check, deviation, repeat or invalidation reason, investigation, and approval.</td><td className="border-t border-border px-4 py-4">Was the result handled consistently when something differed from plan?</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The appropriate depth of detail follows the risk of the decision. A fast process-support check may need a lighter record than a release, contractual, or regulated result, but both should preserve the identity of the sample, method, result, and operator. Define the controlled loss-on-drying method first; ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-method-development-validation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">method-development workflow</Link> explains why temperature, sample preparation, mass, endpoint, and reporting basis belong together.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Keep original output and reported result connected</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Do not let a manually copied percentage become the only surviving result. Retain the original analyzer printout, electronic export, or controlled contemporaneous record, and link it to the worksheet, laboratory information system entry, certificate, or production log that carries the reported value. If the result is transcribed, identify who entered it and how the entry was checked. If a calculation, conversion, rounding rule, or result-basis change is applied, preserve the input and approved rule rather than only the final number.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        This matters particularly where a halogen result supports an online model. Record the sample point, collection interval, material delay, online averaging interval, and laboratory result together. A laboratory test on an identified portion and an online value on a moving stream are different observations until the pairing plan proves they describe the same material interval. Use the <Link href="/blog/online-moisture-analyzer-reference-sampling-plan" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online reference sampling plan</Link> to design that connection before comparing values.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Separate a correction, a repeat, and an investigation</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Clerical correction:</strong> preserve the original entry, identify the correct value, state why the correction was necessary, and record the person and date. Do not erase the original evidence.</li>
        <li><strong>Planned replicate:</strong> retain every replicate and apply the method&apos;s pre-defined averaging, acceptance, or repeat rule. A later result is not automatically entitled to replace an earlier valid result.</li>
        <li><strong>Unplanned retest:</strong> document the trigger before retesting, such as a documented sample-handling departure, analyzer alert, or procedural error. Assess both the original and the new result under the quality system.</li>
        <li><strong>Invalidation or investigation:</strong> keep the original record, evidence, investigation conclusion, impact assessment, and release decision together. Do not rely on a verbal explanation or an unexplained discarded printout.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        FDA&apos;s data-integrity guidance is directed to drug CGMP operations, but its risk-based principle is useful at the boundary: the level of data controls should reflect the possible effect on product quality and record integrity. <SourceLink href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/data-integrity-and-compliance-drug-cgmp-questions-and-answers">FDA&apos;s scope and guidance</SourceLink> should not be applied as a generic regulation outside its field. For a general moisture laboratory, the practical lesson is to decide the exception path before a surprising result creates pressure to find a preferred number.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Choose paper, electronic, or hybrid controls deliberately</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Paper is not inherently less controlled, and electronic capture is not inherently more controlled. Select a system that can preserve the relevant original content, link it to the sample and method, restrict or document changes as appropriate, remain readable for the required retention period, and support review. An analyzer with a printer or RS-232 output may provide a useful first-capture record, but it does not by itself prove that every transfer, spreadsheet, shared folder, or database is controlled. Confirm the installed analyzer&apos;s actual functions and the laboratory&apos;s records process before making any audit-trail or electronic-signature claim.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Where electronic records support a regulated decision, apply the rules that actually govern that laboratory. FDA notes that audit trails or other controls may be appropriate when users normally create, modify, or delete regulated records, and recommends a documented risk assessment based on the effect on product quality, safety, and record integrity. <SourceLink href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/part-11-electronic-records-electronic-signatures-scope-and-application">Its Part 11 scope guidance</SourceLink> is a regulatory reference for applicable FDA records, not a certification of ALZRO equipment or a universal rule for industrial testing.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Review the record before the result drives action</h2>
      <div className="mb-6 rounded-sm border border-border bg-surface p-6">
        <h3 className="text-lg font-bold text-primary">Pre-release review checklist</h3>
        <ul className="mt-4 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
          <li>Sample identity, collection conditions, requested property, and reporting basis match the decision.</li>
          <li>The method ID and revision match the material and intended use; sample mass, programme, endpoint, and units are complete.</li>
          <li>The original analyzer output is available and agrees with the reported value and any calculation or conversion.</li>
          <li>The analyzer was within the laboratory&apos;s current check and maintenance controls, or the exception is assessed.</li>
          <li>All replicates, repeats, deviations, alarms, and corrections are explained according to the approved procedure.</li>
          <li>The reviewer, disposition, and any limit comparison are recorded before the result is used for release, adjustment, or model update.</li>
        </ul>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Keep instrument checks distinct from the result record but connect them when their status affects a decision. ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-routine-verification" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">risk-based routine-verification guide</Link> covers balance, heating, and whole-system checks; a passing check does not validate the material method or make a poor sample representative.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Start with a one-page result-record map: sample ID and condition; controlled method version; analyzer ID and original output; check status; calculation and reported result; review; and the exception route. Test the map by asking whether a different trained person could reconstruct one important result weeks later without relying on memory. For a sample-based method or online-reference workflow review, request a <Link href="/contact?type=sample-test" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sample or method evaluation</Link> with the material, current procedure, record flow, intended decision, and any governing specification.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.nist.gov/metrology/metrological-traceability">NIST, Metrological Traceability: Frequently Asked Questions and NIST Policy</SourceLink>. Defines traceability as a property of a measurement result and describes the documentation and measurement-assurance elements needed to support a claim.</li>
        <li><SourceLink href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/data-integrity-and-compliance-drug-cgmp-questions-and-answers">U.S. FDA, Data Integrity and Compliance With Drug CGMP: Questions and Answers (2018)</SourceLink>. Drug-CGMP data-integrity guidance supporting a risk-based discussion of reliable, accurate records; use only within its regulatory scope.</li>
        <li><SourceLink href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/part-11-electronic-records-electronic-signatures-scope-and-application">U.S. FDA, Part 11, Electronic Records; Electronic Signatures — Scope and Application</SourceLink>. Discusses documented risk assessment, record changes, audit trails, copies, and retention for applicable FDA-regulated electronic records.</li>
        <li><SourceLink href="https://www.gov.uk/government/publications/guidance-on-gxp-data-integrity">MHRA, Guidance on GxP Data Integrity</SourceLink>. Regulatory data-governance context for GxP sectors; the official page notes that OECD guidance takes precedence for UK GLP matters.</li>
      </ul>
    </>
  );
}

function HalogenMeasurementUncertaintyArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Define the result before estimating its uncertainty</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Measurement uncertainty describes the dispersion of values that can reasonably be attributed to a defined measurand; it is not a statement that the analyzer is inaccurate, nor is it the same thing as a single repeatability result. NIST&apos;s <SourceLink href="https://physics.nist.gov/cuu/pdf/tn1297.pdf#page=7">Technical Note 1297</SourceLink> explains that a complete measurement result includes a quantitative uncertainty statement. For a halogen analyzer, first state what the result means: the material or lot, sampling target, preparation, portion mass, heating programme, endpoint, calculation basis, and reported loss-on-drying value. Changing any of those elements can change the measurand and the evidence needed.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Keep the name of the result honest. USP <SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">&lt;731&gt; Loss on Drying</SourceLink> defines loss on drying as volatile matter driven off under specified conditions. An uncertainty estimate therefore applies to the stated thermal result; it does not demonstrate that the mass lost was only water, establish equivalence to a named oven method, or make a small laboratory portion representative of a production batch.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Separate uncertainty from the controls that support it</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Evidence or control</th><th className="px-4 py-3 font-semibold">Question it answers</th><th className="px-4 py-3 font-semibold">What it does not prove alone</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Repeatability study</th><td className="border-t border-border px-4 py-4">How close are independently prepared portions under short-term, specified conditions?</td><td className="border-t border-border px-4 py-4">The full uncertainty of another analyst, day, sample state, or sampling target.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Routine instrument verification</th><td className="border-t border-border px-4 py-4">Is the balance, heater, or approved whole-system check performing as expected?</td><td className="border-t border-border px-4 py-4">That the material method, sample preparation, and sampling plan are fit for purpose.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Method comparison or bias evidence</th><td className="border-t border-border px-4 py-4">Is there a meaningful difference from an appropriate comparator for the stated material and range?</td><td className="border-t border-border px-4 py-4">That every future sample has the same relationship or that thermal loss is water-specific.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Uncertainty estimate</th><td className="border-t border-border px-4 py-4">What evidence-supported dispersion applies to the defined result and decision?</td><td className="border-t border-border px-4 py-4">A reason to ignore a contract, standard, specification, or explicit decision rule.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        NIST distinguishes Type A evaluations based on statistical analysis from Type B evaluations based on other relevant information, such as prior data, calibration reports, specifications, and justified technical knowledge. Its <SourceLink href="https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-4-type-b-evaluation-standard-uncertainty">Type B guidance</SourceLink> is a useful framework, not a requirement to create a complicated spreadsheet for a low-risk process check. The estimate should be proportionate to the decision and documented well enough for another qualified person to review.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Build a cause-and-effect map for the actual workflow</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Begin with a process map rather than a generic analyzer accuracy claim. Eurachem&apos;s <SourceLink href="https://www.eurachem.org/index.php/publications/guides/quam">Quantifying Uncertainty in Analytical Measurement guide</SourceLink> sets out a sequence of specifying the measurand, identifying sources, quantifying them, combining relevant contributions, and reporting the result. For loss on drying, review the whole route from the material target to the reported value, then retain only contributors that are credible and material for the intended range and decision.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Sampling and preservation:</strong> lot heterogeneity, increment selection, container closure, transport, hold time, and moisture gain or loss before testing.</li>
        <li><strong>Preparation and portioning:</strong> mixing, particle-size change, subsampling, pan distribution, portion mass, and the time between preparation and start.</li>
        <li><strong>Thermal procedure:</strong> approved temperature programme, endpoint, environment, residue behavior, and the response of the material to heat.</li>
        <li><strong>Measurement system and data:</strong> weighing and heating status, calculation, rounding, transcription or data transfer, and any justified correction or comparator evidence.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        When the claim concerns a batch or process interval rather than only the delivered laboratory portion, sampling can be a major contributor. Eurachem&apos;s <SourceLink href="https://www.eurachem.org/index.php/publications/guides/musamp">sampling-uncertainty guide</SourceLink> treats sampling, physical preparation, and analysis as one measurement process when the measurand is defined for the sampling target. That is why a perfect balance check cannot compensate for a grab sample that misses segregation or for a portion that changed before testing.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Use study evidence that matches the intended decision</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:font-semibold marker:text-accent">
        <li><strong>Set the decision and range:</strong> identify the requirement, specification limit if any, reporting basis, and whether the result supports release, incoming inspection, process adjustment, or online-reference work.</li>
        <li><strong>Freeze a controlled procedure:</strong> record sample handling, preparation, programme, endpoint, calculations, and instrument-status checks before collecting performance data.</li>
        <li><strong>Design representative experiments:</strong> use independently prepared material that covers the relevant moisture range and practical sources of variation, such as day, analyst, grade, or portion preparation where they belong to routine use.</li>
        <li><strong>Review comparator evidence carefully:</strong> if bias matters, compare with an appropriate approved method or reference and document why it is suitable. Do not apply a correction merely to make results agree.</li>
        <li><strong>Calculate and review:</strong> combine only justified contributions using a documented approach, check whether one source dominates, and approve the estimate for its stated range and use.</li>
        <li><strong>Maintain the estimate:</strong> reassess after a material, supplier, procedure, analyzer, sample route, or decision-rule change, and use control data to detect whether the established evidence remains applicable.</li>
      </ol>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The existing <Link href="/blog/halogen-moisture-analyzer-repeatability-reproducibility" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">repeatability and intermediate-precision guide</Link> can help plan the experimental part of this work. Keep it separate from the routine readiness evidence in ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-routine-verification" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">risk-based verification plan</Link>: both matter, but they answer different questions.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Do not turn a borderline result into an undocumented pass</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A numerical result close to a limit needs a documented decision rule before it is interpreted. Eurachem&apos;s <SourceLink href="https://www.eurachem.org/index.php/publications/guides/uncertcompliance">2021 compliance guide</SourceLink> explains that a conformity decision should bring together the specification, measurement uncertainty, and a rule describing how uncertainty is used for acceptance or rejection. It also notes that sampling contributions may matter when a decision applies to a lot or batch. The customer, regulator, named standard, or quality system may specify the rule; do not invent a guard band, confidence level, or retest rule after seeing a borderline result.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Report enough context for the recipient to understand what the uncertainty attaches to: the result and units or basis, controlled method revision, sample or batch identity, uncertainty expression and coverage factor when used, applicable range, date or data set, and the decision rule for a conformity statement. NIST&apos;s <SourceLink href="https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-7-reporting-uncertainty">reporting guidance</SourceLink> similarly calls for the uncertainty value, coverage information where relevant, and a description of significant components and evaluation methods. Use the reporting format required by the governing method or customer agreement.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Connect laboratory uncertainty to online measurement responsibly</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A halogen analyzer can provide a practical sample-based loss-on-drying comparator for an online NIR or microwave system, but it does not represent a moving process by itself. Pair the process point, increments, sampling time, transport delay, online averaging window, laboratory handling, and reported basis before using laboratory results for calibration or verification. The <Link href="/blog/online-moisture-analyzer-reference-sampling-plan" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online reference-sampling plan</Link> explains that connection; the <Link href="/resources/online-vs-halogen-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online-versus-halogen selection guide</Link> explains why the two measurements have complementary rather than interchangeable roles.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Start with the decision that the result must support, then build an uncertainty estimate from evidence that represents the actual material, sampling target, method, and range. Keep the result named as loss on drying unless an appropriate water-specific method supports a different claim. For a new laboratory method or a laboratory-to-online workflow, <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">request a sample and method evaluation</Link> with the material, current procedure, specification wording, expected range, and intended decision.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://physics.nist.gov/cuu/pdf/tn1297.pdf">NIST Technical Note 1297, Guidelines for Evaluating and Expressing the Uncertainty of NIST Measurement Results</SourceLink>. Definitions, Type A and Type B evaluations, combination, expansion, and reporting of uncertainty.</li>
        <li><SourceLink href="https://www.eurachem.org/index.php/publications/guides/quam">Eurachem/CITAC, Quantifying Uncertainty in Analytical Measurement, third edition</SourceLink>. A practical analytical-chemistry framework for specifying the measurand, identifying sources, quantifying contributions, and reporting uncertainty.</li>
        <li><SourceLink href="https://www.eurachem.org/index.php/publications/guides/musamp">Eurachem, Measurement Uncertainty Arising from Sampling, second edition</SourceLink>. Explains when sampling and physical preparation contribute to the uncertainty of a result defined for a sampling target.</li>
        <li><SourceLink href="https://www.eurachem.org/index.php/publications/guides/uncertcompliance">Eurachem/CITAC, Use of Uncertainty Information in Compliance Assessment, second edition</SourceLink>. Guidance on documented decision rules, uncertainty, and conformity assessment against stated limits.</li>
        <li><SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">USP &lt;731&gt;, Loss on Drying</SourceLink>. Defines loss on drying as volatile matter driven off under specified conditions and distinguishes it from water determination where applicable.</li>
      </ul>
    </>
  );
}

function HalogenCleaningMaintenanceArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Treat cleaning as contamination control, not a cosmetic task</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A halogen moisture analyzer combines an analytical balance with a heating chamber. Sample residue can therefore matter in two ways: it can transfer material between tests, and it can affect the heating or weighing conditions on which a loss-on-drying result depends. A published METTLER TOLEDO manual advises regular cleaning of the temperature sensor and protective glass to support precise results, while its current HX204 instructions also identify the fan grill and, where fitted, dust filter as maintenance points. <SourceLink href="https://www.mt.com/mt_ext_files/Editorial/Generic/1/HB_43_2003_0x000010083f7a7bd74000931d_files/HB43-BA-e-11780531A.pdf">Those manuals</SourceLink> are useful examples—not instructions for every ALZRO instrument.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Start with the laboratory&apos;s approved procedure and the actual analyzer manual. Do not treat a successful wipe-down as proof that a material method remains valid. USP <SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">&lt;731&gt; Loss on Drying</SourceLink> defines the result as volatile matter driven off under specified conditions; cleaning cannot show what the lost mass was, correct an unsuitable temperature, or make a non-representative test portion representative.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Separate operator cleaning from service work</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Activity</th><th className="px-4 py-3 font-semibold">Typical scope</th><th className="px-4 py-3 font-semibold">Control point</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Between-sample cleanup</th><td className="border-t border-border px-4 py-4">Remove the disposable pan and permitted loose residue; inspect the pan support and chamber for carryover.</td><td className="border-t border-border px-4 py-4">Protect the next sample and do not spread powder into openings or the balance area.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Scheduled operator cleaning</th><td className="border-t border-border px-4 py-4">Clean user-removable shields, supports, glass, exterior surfaces, or filters only as the model manual permits.</td><td className="border-t border-border px-4 py-4">Use the named materials and reassemble every component in its correct position.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Service or repair</th><td className="border-t border-border px-4 py-4">Work inside the housing, electrical repair, heater replacement, fault diagnosis, or a damaged safety component.</td><td className="border-t border-border px-4 py-4">Stop use and refer the work to qualified personnel or the manufacturer&apos;s authorized service route.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The boundary is deliberate. Sartorius&apos;s MA160 operating instructions say to disconnect power before cleaning, prevent dust or liquid entering the analyzer, and not open the housing because its internal parts are not operator-cleanable, repairable, or replaceable. <SourceLink href="https://shop.sartorius.com/medias/Sartorius-Moisture-Analyzer.pdf?context=bWFzdGVyfGRvY3VtZW50c3w4NDA3Njc2fGFwcGxpY2F0aW9uL3BkZnxhREUxTDJneU5DODVOakl5TWpVME1UVTNPRFUwfGQyZmY3Zjk2NTRkYjY3NTU1ZjQ2NTEwMjg2NDE1YmNiMWY2NzAwMWFjOThhNDQzZjJiOWUzNGYzNGMxYjVhMjY)">Its operator guidance</SourceLink> illustrates why a local work instruction must say what is accessible and when to escalate.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Use a safe, model-specific cleaning sequence</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:font-semibold marker:text-accent">
        <li><strong>Make the analyzer safe:</strong> end the measurement, allow the heating module and sample chamber to cool, disconnect power if the approved instructions require it, and apply any laboratory controls for the tested material.</li>
        <li><strong>Identify the residue:</strong> record unusual buildup, corrosion, sticky deposits, spilled liquid, damaged glass, or a suspected hazardous residue before deciding that routine cleaning is suitable. Follow the material safety information and laboratory waste route.</li>
        <li><strong>Remove only permitted components:</strong> take out the pan, pan support, heat shield, glass, reflector, or filter only where the current model documentation authorizes operator removal. Keep fasteners and parts together to prevent incorrect reassembly.</li>
        <li><strong>Use approved materials sparingly:</strong> follow the instrument manual on cloth, tissue, cleaning agent, and solvent compatibility. Do not spray or pour liquid into the unit, use abrasives, or improvise with a strong solvent because another analyzer manual permits it.</li>
        <li><strong>Inspect and reassemble:</strong> make sure that the chamber is dry, components are seated correctly, and nothing is touching the lamp, sensor, balance mechanism, or moving lid. Escalate a cracked protective glass, damaged seal, loose part, or persistent contamination.</li>
        <li><strong>Return under control:</strong> power up and perform the inspection, warm-up, and documented functional checks required by the model and laboratory procedure before the analyzer returns to quality decisions.</li>
      </ol>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Details that seem interchangeable are not. One METTLER TOLEDO manual warns that liquid entering the housing, unsuitable agents, solvents, or abrasives can damage an analyzer, and directs users to lightly moistened lint-free materials and wipe spills promptly. It also warns not to touch the halogen lamp, because contamination can make heat distribution uneven and distort results. <SourceLink href="https://www.mt.com/dam/P5/labtec/05_Moisture_Analyzer/00_Family/05_Documents/08_Other/User-Manual/UM-HE73/UM-HE73-en.pdf">The HE73 manual</SourceLink> is an equipment-specific example; use the actual model&apos;s reference manual as the controlling source.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Set the interval from material risk and actual evidence</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A fixed calendar alone is usually a weak maintenance plan. Increase cleaning and inspection attention when powders are dusty, samples splatter or foam, sticky materials contact removable parts, corrosive residues are possible, throughput is high, or different products are run on the same instrument. Conversely, do not extend an interval merely because the exterior looks clean: inspect the chamber and the manufacturer-designated airflow or optical areas. NIST&apos;s measurement-practice resources emphasize that environmental and handling factors affect weighing operations; they support documenting the actual conditions rather than assuming an instrument is isolated from them. <SourceLink href="https://www.nist.gov/pml/owm/laboratory-metrology/documentary-standards-and-resources/gmps">NIST&apos;s GMP index</SourceLink> is useful general context, not a moisture-analyzer cleaning schedule.
      </p>
      <div className="mb-6 rounded-sm border border-border bg-surface p-6">
        <h3 className="text-lg font-bold text-primary">A practical cleaning record</h3>
        <ul className="mt-4 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
          <li>Analyzer ID, date, operator, reason for cleaning, and material or product family where relevant.</li>
          <li>Residue observed, accessible components cleaned, approved agent or consumable used, and any part replaced.</li>
          <li>Condition after reassembly, required inspection or check result, reviewer, and release or service decision.</li>
          <li>Recurring patterns such as the same product, location, residue, or component that may require a revised method, containment, or service assessment.</li>
        </ul>
      </div>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Cleaning and verification answer different questions</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Cleaning controls visible residue and helps protect the instrument&apos;s intended operating condition. Verification provides separate evidence about balance, heating, or whole-system performance. After a spill, heavy buildup, disassembly beyond routine scope, damaged component, abnormal check, or result complaint, follow the quality system&apos;s hold and investigation process rather than relying on cleaning alone. ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-routine-verification" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">risk-based verification guide</Link> explains the complementary mass, heater, and whole-system checks.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For routine product work, cleaning also belongs beside controlled handling of the test portion. Read the <Link href="/blog/halogen-moisture-analyzer-sample-preparation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sample-preparation guide</Link> before treating a clean analyzer as a complete answer to carryover or variability. For a material-specific maintenance or method review, request a <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sample and method evaluation</Link> with the material safety information, current analyzer model, approved procedure, residue observed, and the quality decision affected.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">USP &lt;731&gt; Loss on Drying</SourceLink>. Defines loss on drying as volatile matter driven off under specified conditions, rather than a universal water result.</li>
        <li><SourceLink href="https://www.mt.com/dam/P5/labtec/05_Moisture_Analyzer/00_Family/05_Documents/08_Other/User-Manual/UM-HE73/UM-HE73-en.pdf">METTLER TOLEDO HE73 Moisture Analyzer User Manual</SourceLink>. Model-specific cleaning precautions for lint-free materials, liquids, cleaning agents, protective glass, and halogen lamp handling.</li>
        <li><SourceLink href="https://www.mt.com/dam/product_organizations/laboratory_weighing/moisture/products/firefox/documentation/en/30019565_HX204_OperatingInstructions_EN.pdf">METTLER TOLEDO HX204 Operating Instructions</SourceLink>. Model-specific maintenance examples covering removable protective glass, fan-grill cleaning, and dust-filter inspection.</li>
        <li><SourceLink href="https://shop.sartorius.com/medias/Sartorius-Moisture-Analyzer.pdf?context=bWFzdGVyfGRvY3VtZW50c3w4NDA3Njc2fGFwcGxpY2F0aW9uL3BkZnxhREUxTDJneU5DODVOakl5TWpVME1UVTNPRFUwfGQyZmY3Zjk2NTRkYjY3NTU1ZjQ2NTEwMjg2NDE1YmNiMWY2NzAwMWFjOThhNDQzZjJiOWUzNGYzNGMxYjVhMjY)">Sartorius MA160 Operating Instructions</SourceLink>. Model-specific operator boundary, electrical safety, and housing-cleaning guidance.</li>
        <li><SourceLink href="https://www.nist.gov/pml/owm/laboratory-metrology/documentary-standards-and-resources/gmps">NIST Good Measurement Practices</SourceLink>. General weighing context on environmental and handling influences; not a halogen-analyzer maintenance procedure.</li>
      </ul>
    </>
  );
}

function HalogenRoutineVerificationArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">What routine verification can—and cannot—show</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A halogen analyzer is both a weighing instrument and a controlled heating system. Routine verification should therefore produce evidence that the balance, the heater, and the combined measurement process remain suitable between formal calibrations. It is not a substitute for a material method. USP&apos;s <SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">Loss on Drying &lt;731&gt;</SourceLink> defines the result as volatile matter driven off under the specified conditions; it is not automatically a water-specific result. If a result will support release, a customer specification, or online-sensor calibration, retain the approved material method, sample plan, and reporting basis alongside the instrument records.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        This distinction is practical. A successful routine check gives confidence that the instrument behaved as expected under the documented test conditions. It does not prove that a heat-sensitive sample did not decompose, that residual solvent was absent, or that the laboratory portion represented a mixed lot. Those questions belong in <Link href="/blog/halogen-moisture-analyzer-method-development-validation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">method development and validation</Link>, not in an instrument-only check.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Use three checks with different purposes</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr>
              <th className="px-4 py-3 font-semibold">Check</th>
              <th className="px-4 py-3 font-semibold">What it addresses</th>
              <th className="px-4 py-3 font-semibold">Record and decision</th>
            </tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white">
              <th className="border-t border-border px-4 py-4 font-semibold text-primary">Weighing function</th>
              <td className="border-t border-border px-4 py-4">Response to a suitable known mass at a stable, level, draft-protected bench.</td>
              <td className="border-t border-border px-4 py-4">Mass ID and certificate status, observed value, acceptance rule, operator, date, and any adjustment or hold decision.</td>
            </tr>
            <tr className="bg-surface">
              <th className="border-t border-border px-4 py-4 font-semibold text-primary">Heating function</th>
              <td className="border-t border-border px-4 py-4">Whether the heating unit reaches the documented test condition when assessed with a suitable device and procedure.</td>
              <td className="border-t border-border px-4 py-4">Target and observed condition, device identity, correction if applicable, tolerance, and cool-down or repeat-test result.</td>
            </tr>
            <tr className="bg-white">
              <th className="border-t border-border px-4 py-4 font-semibold text-primary">Whole-system performance</th>
              <td className="border-t border-border px-4 py-4">The balance and heater together, using a qualified reference material or vendor-supported procedure.</td>
              <td className="border-t border-border px-4 py-4">Lot and expiry, environmental conditions when required, result, control limits, trend, and investigation outcome.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The three checks should not be treated as interchangeable. Mettler Toledo&apos;s current moisture-analyzer guidance, for example, describes separate weighing and heating tests in addition to a whole-instrument performance test, and states that the overall test does not replace periodic weight or temperature tests. <SourceLink href="https://www.mt.com/ca/en/home/products/Laboratory_Weighing_Solutions/moisture-analyzers/smartcal-substance/smartcal-for-moisture-analyzer.html">Its routine-testing guidance</SourceLink> is a useful equipment-specific example; use the procedure, controls, and tolerances approved for the analyzer and quality system actually in use.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Set the interval from risk and evidence</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Do not invent a daily, weekly, or annual interval simply because another laboratory uses one. NIST says it does not prescribe one fixed recalibration interval and instead points to accuracy needs, contractual or regulatory requirements, inherent stability, environmental factors, and measurement-assurance data. <SourceLink href="https://www.nist.gov/calibrations/recommended-calibration-interval">NIST&apos;s interval guidance</SourceLink> supports starting with a documented risk assessment, then using results and trends to refine the interval.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Start tighter when risk is higher:</strong> increase scrutiny for release decisions, narrow decision margins, high sample throughput, low test masses, frequent temperature changes, vibration, drafts, dust, corrosive residues, or recent repair and relocation.</li>
        <li><strong>Define event-triggered checks:</strong> require an appropriate check after a failed control result, service, transport, a power or environmental upset, a dropped test mass, or a method complaint—not only on the normal schedule.</li>
        <li><strong>Trend rather than merely pass/fail:</strong> review direction, scatter, repeats, and interventions. A result inside a broad tolerance can still be a signal to investigate if it has shifted from the established baseline.</li>
        <li><strong>Keep calibration and verification distinct:</strong> a routine check demonstrates continued control against a defined rule; formal calibration or service establishes the documented instrument status using appropriate traceability and scope.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Build a usable verification record</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        For the weighing check, select a mass that is suitable for the intended test range and maintain its identity and calibration status. NIST describes working laboratory balances being supported by regularly recertified mass standards, and notes that ambient conditions can matter in high-accuracy mass work. <SourceLink href="https://www.nist.gov/mml/acmd/fluid-characterization-group/calibration-facilities">Its mass-calibration facilities overview</SourceLink> provides helpful traceability context. In a routine laboratory check, follow the applicable procedure rather than copying a national-metrology laboratory design.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Before any performance run, check that the instrument is level, clean, cool if the procedure requires it, and operating in the same environment in which it is normally used. Record the instrument ID, method or test procedure revision, check-material or device ID, result, acceptance criterion, ambient condition where relevant, and the person who reviewed the result. For a temperature-sensitive whole-system material, control its storage, lot, expiry, handling, distribution on the pan, and start time because those factors can affect the response. <SourceLink href="https://www.mt.com/dam/MT-NA/WeighMatter/SOPs_for_SmartCal_Calibration.pdf">One published vendor SOP</SourceLink> illustrates these controls; it is not a universal procedure or acceptance limit.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">When a check fails: protect the decision first</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li>Stop using the affected result for new quality decisions until the documented procedure permits release.</li>
        <li>Confirm simple, permitted causes: instrument warm-up or cool-down state, leveling, pan condition, cleanliness, airflow, selected program, reference-material status, and data-entry error.</li>
        <li>Repeat only as the SOP allows, documenting the original failure and the reason for any repeat. Do not discard an out-of-control result.</li>
        <li>If the problem remains, place the analyzer under the quality system&apos;s hold or out-of-service status, arrange qualified assessment or calibration, and assess the scope of potentially affected work according to the laboratory&apos;s deviation procedure.</li>
        <li>After resolution, document the as-found and as-left condition, any required method check, and the evidence needed before returning the analyzer to service.</li>
      </ol>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Connect laboratory control to online measurement carefully</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A well-controlled <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen moisture analyzer</Link> can support sample-based quality control and reference testing for an online model. It does not turn a grab sample into a continuous measurement. When using the laboratory result to evaluate an online NIR or microwave trend, define the sampling point, increments, timing, transport delay, sample preparation, test method, and comparison window before collecting pairs. The <Link href="/resources/online-vs-halogen-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online-versus-halogen selection guide</Link> explains why the two systems have different roles and why many processes need both.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Write one short, controlled plan that names the material method, the three relevant instrument checks, risk-based frequency, acceptance rules, record fields, escalation path, and review owner. Then establish a baseline before tightening specifications or using the result as an online-model reference. For the AL-1201, start with the approved method and the laboratory&apos;s quality requirements; its 1 mg readability and 40–230°C programmable range do not determine a verification interval or a material acceptance limit on their own.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">USP &lt;731&gt;, Loss on Drying</SourceLink>. Defines loss on drying as volatile matter driven off under specified conditions and distinguishes it from water determination where applicable.</li>
        <li><SourceLink href="https://www.nist.gov/calibrations/recommended-calibration-interval">NIST, Recommended Calibration Interval</SourceLink>. Explains why intervals depend on application risk, requirements, stability, environment, and measurement-assurance evidence rather than a fixed universal period.</li>
        <li><SourceLink href="https://www.nist.gov/mml/acmd/fluid-characterization-group/calibration-facilities">NIST, Calibration Facilities</SourceLink>. Background on traceable mass standards and conditions relevant to high-accuracy weighing.</li>
        <li><SourceLink href="https://www.mt.com/ca/en/home/products/Laboratory_Weighing_Solutions/moisture-analyzers/smartcal-substance/smartcal-for-moisture-analyzer.html">Mettler Toledo, Moisture Analyzer Performance Testing with SmartCal</SourceLink>. Manufacturer guidance on separate weighing, heating, and whole-instrument checks; example only, subject to instrument-specific instructions.</li>
        <li><SourceLink href="https://www.mt.com/dam/MT-NA/WeighMatter/SOPs_for_SmartCal_Calibration.pdf">Mettler Toledo, SOP for Periodic SmartCal Test</SourceLink>. Example controls for a temperature-sensitive performance-test material, including environment, handling, control limits, and failure response.</li>
      </ul>
    </>
  );
}

function HalogenVsOvenDryingArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Start with the required result, not the faster instrument</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        An oven method and a halogen moisture analyzer are both thermal loss-on-drying approaches: each reports the mass a prepared sample loses under stated conditions. The result is therefore defined by the complete procedure, not by the word “moisture” on an instrument display. USP&apos;s <SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">&lt;731&gt; Loss on Drying</SourceLink> states that loss on drying is volatile matter driven off under the specified conditions. ASTM <SourceLink href="https://store.astm.org/e1868-26.html">E1868-26</SourceLink> similarly describes thermogravimetric loss on drying as mass loss under a specific temperature-and-time set, without identifying what was lost.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Keep the named oven procedure when it is the contractual, regulatory, pharmacopeial, or customer-approved reference. Consider a <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen moisture analyzer</Link> for rapid in-process or laboratory quality-control feedback only after a material-specific study shows that its result is fit for the intended decision. Faster completion does not establish equivalence, water specificity, or release-method status.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Compare the measurement systems by the decision they support</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3">Decision question</th><th className="px-4 py-3">Oven drying</th><th className="px-4 py-3">Halogen loss on drying</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Best starting point</th><td className="border-t border-border px-4 py-3">A named or approved reference procedure, especially where an external requirement specifies oven conditions.</td><td className="border-t border-border px-4 py-3">Rapid, sample-based control where a thermal method has been demonstrated fit for the material and decision.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-3 font-semibold text-primary">What controls the result</th><td className="border-t border-border px-4 py-3">Sample preparation, container, oven type and airflow, temperature, duration, cooling/desiccation, and weighing sequence.</td><td className="border-t border-border px-4 py-3">Sample preparation, pan loading, heat programme, sample mass, endpoint, instrument condition, and weighing-and-heating sequence.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Primary advantage</th><td className="border-t border-border px-4 py-3">Direct alignment with the specified oven method when that is the required reference.</td><td className="border-t border-border px-4 py-3">A shorter feedback cycle that can support routine checks, method development, and targeted process response.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Key limitation</th><td className="border-t border-border px-4 py-3">A slow result may be too late for an operating adjustment; it still measures loss under its own procedure.</td><td className="border-t border-border px-4 py-3">A different heating profile or endpoint can create a different loss; it is not automatically interchangeable with an oven result.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        ASTM E1868 says thermogravimetric results <em>may</em> be equivalent to other tests, while also limiting the result to mass lost under the selected conditions. That is the right evidence standard for this choice: test equivalence for the actual material, procedure, and decision rather than inferring it from similar-looking equipment.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Identify the variables most likely to create a difference</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Property and reporting basis:</strong> define whether the requirement is loss on drying, moisture by a named method, water, wet-basis moisture, or dry-basis moisture. Do not relabel a loss-on-drying value as water without evidence that the procedure supports that claim.</li>
        <li><strong>Sampling and physical preparation:</strong> specify the lot, increments, container, hold time, particle size or grinding, and mixing. Eurachem&apos;s <SourceLink href="https://www.eurachem.org/index.php/60-publications/guides/535-gd-vampis-2024">2024 VaMPIS guidance</SourceLink> treats primary sampling and physical sample preparation as part of validating the whole measurement procedure, not as steps outside it.</li>
        <li><strong>Heat transfer and exposure:</strong> record oven configuration, air movement, vessel or pan geometry, spread thickness, temperature programme, and endpoint or fixed time. These conditions can affect evaporation, oxidation, decomposition, skin formation, or retained material.</li>
        <li><strong>Sample mass and presentation:</strong> use the stated mass range and a repeatable thin, even distribution where the procedure calls for it. A clumped, crusted, or segregated portion can produce a method difference that is actually a sample-preparation failure.</li>
        <li><strong>Instrument status and records:</strong> confirm the weighing and heating functions using the laboratory&apos;s approved plan. A calibrated instrument alone does not make every result traceable or fit for purpose; NIST makes that distinction explicitly in its <SourceLink href="https://www.nist.gov/metrology/metrological-traceability">traceability guidance</SourceLink>.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Run an equivalence study before changing a reported method</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Write the intended use:</strong> state whether the halogen result will be used for screening, process adjustment, supplier comparison, release support, or an online-analyzer reference. Preserve the named oven method where the requirement requires it.</li>
        <li><strong>Lock the comparator:</strong> identify the approved oven procedure and its version, sample preparation, result basis, acceptance rule, and uncertainty or tolerance appropriate to the decision.</li>
        <li><strong>Collect representative material:</strong> include the expected low, normal, and high loss range plus meaningful product grades, particle sizes, formulations, temperatures, and seasonal or supplier variation. Test separately prepared portions from the same controlled sample.</li>
        <li><strong>Compare repeatability and bias:</strong> record every condition and examine the difference against the decision margin. Do not accept a shortcut because a small set of matched results looks close.</li>
        <li><strong>Approve, control, and recheck:</strong> document the selected halogen programme, sample mass, endpoint, acceptance approach, verification plan, and change triggers. Reassess after material, supplier, formulation, or procedure changes.</li>
      </ol>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The detailed thermal setup belongs in ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-method-development-validation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen method-development workflow</Link>. Once the procedure is in routine use, maintain its measuring system through the separate <Link href="/blog/halogen-moisture-analyzer-routine-verification" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">risk-based verification plan</Link>.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Use a halogen method as a reference for online data only with a sampling plan</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A validated halogen method can be a practical rapid comparator for an online NIR or microwave trend, but it still characterizes a collected sample. Define the process point, increments, sample sealing, transport delay, laboratory hold time, online averaging window, and disagreement response before collecting calibration pairs. The <Link href="/blog/online-moisture-analyzer-reference-sampling-plan" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online reference-sampling guide</Link> explains why a defensible pair must represent the same material interval.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Retain the oven method whenever it is the required reference. Add a halogen analyzer when rapid feedback has value and a documented comparison demonstrates fitness for the material, range, and decision. If the requirement is specifically water, review the separate <Link href="/blog/halogen-moisture-analyzer-vs-karl-fischer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen-versus-Karl-Fischer selection guide</Link> instead of assuming either thermal result is water-specific. For a method review, request a <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sample and method evaluation</Link> with the material, present oven procedure, required result, expected range, and intended decision.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://store.astm.org/e1868-26.html">ASTM E1868-26, Standard Test Methods for Loss-On-Drying by Thermogravimetry</SourceLink>. Defines the method as mass loss under specified temperature-and-time conditions, notes that the identity of the lost material is not determined, and states that equivalence to other test methods may occur.</li>
        <li><SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">USP &lt;731&gt;, Loss on Drying</SourceLink>. Defines loss on drying as volatile matter driven off under specified conditions and distinguishes it from water determination where water is the only volatile constituent.</li>
        <li><SourceLink href="https://www.eurachem.org/index.php/60-publications/guides/535-gd-vampis-2024">Eurachem/EUROLAB/CITAC/Nordtest/AMC, Validation of Measurement Procedures that Include Sampling (2024)</SourceLink>. Includes primary sampling and physical sample preparation in validation of the overall measurement procedure.</li>
        <li><SourceLink href="https://www.nist.gov/metrology/metrological-traceability">NIST, Metrological Traceability: Frequently Asked Questions and NIST Policy</SourceLink>. Explains that traceability is a property of a documented measurement result, not of an instrument by itself, and does not automatically establish fitness for purpose.</li>
      </ul>
    </>
  );
}

function HalogenVsKarlFischerArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Start with the property the specification actually requires</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A halogen moisture analyzer is a fast thermogravimetric loss-on-drying tool: it reports the change in sample mass after the selected heating programme. Karl Fischer (KF) titration is a chemical method intended to determine water. The distinction is not semantic. USP&apos;s <SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">&lt;731&gt; Loss on Drying</SourceLink> defines the result as volatile matter driven off under the specified conditions, whereas USP&apos;s <SourceLink href="https://doi.usp.org/USPNF/USPNF_M99710_04_01.html">&lt;921&gt; Water Determination</SourceLink> provides water-determination methods selected according to the nature of the article. First identify whether the approved requirement says water, loss on drying, volatile matter, solids, or another named result. That requirement—not a preferred instrument—sets the starting point.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        This guide is for laboratories comparing a rapid halogen result with a KF result for incoming inspection, process checks, release support, or online-sensor reference testing. It is not a substitute for the customer specification, pharmacopeial monograph, safety review, or a material-specific validation. A method can be repeatable and still answer the wrong question if its result definition differs from the decision it supports.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">What each method measures—and what can distort it</h2>
      <div className="mb-6 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[700px] border-collapse bg-white text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3">Question</th><th className="px-4 py-3">Halogen loss on drying</th><th className="px-4 py-3">Karl Fischer titration</th></tr>
          </thead>
          <tbody>
            <tr className="bg-white"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Reported property</th><td className="border-t border-border px-4 py-3 text-muted">Mass lost under stated sample preparation, temperature, time, and endpoint conditions.</td><td className="border-t border-border px-4 py-3 text-muted">Water determined by the KF reaction under a suitable procedure.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Useful fit</th><td className="border-t border-border px-4 py-3 text-muted">Rapid routine screening where the relevant loss is demonstrated to represent the required quality result.</td><td className="border-t border-border px-4 py-3 text-muted">A water-specific requirement, including materials where non-water volatile loss would make heating ambiguous.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Key method risks</th><td className="border-t border-border px-4 py-3 text-muted">Solvents, other volatile constituents, decomposition, oxidation, skin formation, splattering, or incomplete drying can change mass loss.</td><td className="border-t border-border px-4 py-3 text-muted">Solubility, side reactions, reagent choice, extraction, blanks, sample handling, and endpoint conditions can affect the water result.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-3 font-semibold text-primary">Do matching numbers prove equivalence?</th><td className="border-t border-border px-4 py-3 text-muted" colSpan={2}>No. Agreement must be demonstrated across representative material, concentration range, preparation, and intended use—not inferred from one comparison.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        ASTM <SourceLink href="https://store.astm.org/e0203-23.html">E203-23</SourceLink> describes volumetric KF as a method for free water and water of hydration in many organic and inorganic solids and liquids, but its scope also calls for suitable procedure choices where direct determination is not possible. ISO <SourceLink href="https://www.iso.org/standard/5037.html">760:1978</SourceLink>, confirmed in 2021, likewise frames KF as determination of water by a defined titration method. Neither standard makes every sample simple: choose the procedure, sample size, reagent system, and preparation for the material at hand.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Use the decision, material, and method limits to select the test</h2>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Choose loss on drying first</strong> when the approved requirement is loss on drying or an oven-loss result, and trials show that the halogen method agrees with that required procedure for the material and range. It is often useful when rapid routine feedback matters and heating does not introduce an unacceptable bias.</li>
        <li><strong>Choose KF first</strong> when the requirement is specifically water, when the sample contains meaningful non-water volatiles, or when a heat-based loss would be difficult to interpret. ASTM E203 notes that coulometric KF should be considered for routine very-low-water work, while volumetric KF is used across a wide water range; the applicable standard and lab procedure should govern the final choice.</li>
        <li><strong>Do not choose either method on convenience alone</strong> for reactive, heat-sensitive, foaming, poorly soluble, multiphase, or hazardous samples. Confirm compatibility, safe handling, and the laboratory&apos;s validated procedure before testing.</li>
        <li><strong>Separate process control from release testing</strong> when needed. A fast loss-on-drying trend can support an operational decision, while a water-specific reference method supports a different specification. Label each result with its method and conditions instead of silently treating them as one number.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">AL-1201 halogen moisture analyzer</Link> is designed for rapid sample-based loss-on-drying work. Its temperature range and readability do not establish that a result is water-specific or make it interchangeable with KF. For thermal method setup, see ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-method-development-validation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">halogen method-development workflow</Link>.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Run a comparison study before changing a reported result</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Write the intended claim:</strong> name the property, reporting basis, specification or contract, decision limit, and whether the method supports screening, release, or calibration.</li>
        <li><strong>Control sampling and preparation:</strong> collect representative material, define container and maximum hold time, and minimize water gain or loss before both tests. A poor comparison can reflect sample handling rather than a method difference.</li>
        <li><strong>Test the relevant range and variants:</strong> include low, normal, and high conditions plus realistic changes in grade, particle size, formulation, solvent content, and temperature. Use separate prepared portions and record the full method conditions.</li>
        <li><strong>Evaluate bias and repeatability for the decision:</strong> document the observed relationship and acceptance approach; do not relabel a loss-on-drying result as water merely because a few results happen to be close.</li>
        <li><strong>Lock the procedure and keep verifying it:</strong> state the heating programme or KF procedure, sample mass, endpoint, reagents where relevant, equipment checks, records, change control, and investigation path. Review after a material, supplier, formulation, or procedure change.</li>
      </ol>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Instrument control remains necessary but does not validate the material method. A documented mass, heater, and whole-system check plan supports the halogen side of the work; read the <Link href="/blog/halogen-moisture-analyzer-routine-verification" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">risk-based routine verification guide</Link> for that separate layer of assurance.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Connecting laboratory results to online moisture data</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        An online instrument and a laboratory test have complementary roles. Online NIR and microwave systems observe a moving process continuously; a halogen analyzer or KF method characterizes a collected sample. Before using either laboratory result to calibrate or verify an online trend, define the sample point, increments, sealing, process and transport delay, laboratory method, time-alignment window, and response to disagreement. ALZRO&apos;s <Link href="/resources/online-vs-halogen-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online-versus-halogen selection guide</Link> explains how to assign those roles without presenting a grab sample as continuous measurement.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        If the decision asks for water, start with the named water method and establish that the material is compatible with it. If the decision asks for loss on drying or a rapid, validated thermal proxy, use a halogen method with controlled sampling and documented conditions. Where both methods are relevant, keep their names and purposes separate, then prove any relationship with representative comparison data. For a method-selection review, <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">request a sample and method evaluation</Link> with the material, present method, specification wording, expected range, and intended decision.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://doi.usp.org/USPNF/USPNF_M99510_02_01.html">USP &lt;731&gt;, Loss on Drying</SourceLink>. Defines loss on drying as volatile matter driven off under specified conditions and points to water determination when water is the only volatile constituent.</li>
        <li><SourceLink href="https://doi.usp.org/USPNF/USPNF_M99710_04_01.html">USP &lt;921&gt;, Water Determination</SourceLink>. Water-determination methods and method-selection context for pharmacopeial articles.</li>
        <li><SourceLink href="https://store.astm.org/e0203-23.html">ASTM E203-23, Standard Test Method for Water Using Volumetric Karl Fischer Titration</SourceLink>. Scope, application range, interference context, and distinction between volumetric and coulometric KF.</li>
        <li><SourceLink href="https://www.iso.org/standard/5037.html">ISO 760:1978, Determination of Water — Karl Fischer Method</SourceLink>. General KF titration principle; ISO records this edition as confirmed in 2021.</li>
      </ul>
    </>
  );
}

function HalogenAnalyzerLaboratoryLocationArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">Choose the location before treating the result as a method result</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A halogen moisture analyzer is both a balance and a heated drying system, so its bench location is part of the conditions behind every loss-on-drying result. NIST&apos;s <SourceLink href="https://www.nist.gov/system/files/documents/2019/05/14/gmp-10-weighing-operation-factors-20190506.pdf">Good Measurement Practice for weighing operations</SourceLink> identifies air currents, thermal equilibrium, balance drift, static effects, and operator technique as potential sources of mass-measurement error. That does not mean every laboratory needs a national-metrology environment. It means the location, method risk, and expected measurement performance need to be considered together instead of assuming that a powered-on analyzer is unaffected by its surroundings.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Start with the instructions for the analyzer actually in use. For example, Mettler Toledo&apos;s current HX204 manual specifies an indoor, firm, horizontal location, avoidance of strong drafts, direct sunlight, excessive temperature fluctuation, dust, and vibration, plus adequate clearance for warm air. <SourceLink href="https://www.mt.com/dam/MT-TW/PDFs/HX204_RM_en_30019565J.pdf#page=15">Read the installation guidance</SourceLink> as a model-specific example, not as a substitute for ALZRO&apos;s manual, local safety rules, or the approved laboratory procedure.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Separate the location risks that affect a heated weighing test</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Location condition</th><th className="px-4 py-3 font-semibold">Why it can matter</th><th className="px-4 py-3 font-semibold">Practical control</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Air movement</th><td className="border-t border-border px-4 py-4">Drafts can disturb a small mass indication and can change sample cooling or heating conditions. Doors, open windows, fans, and HVAC outlets are common sources.</td><td className="border-t border-border px-4 py-4">Use a sheltered bench position; keep the draft shield correctly fitted where the instrument requires one; investigate repeatable reading movement before testing product.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Vibration and unstable support</th><td className="border-t border-border px-4 py-4">Foot traffic, nearby rotating equipment, moving carts, or a flexible bench can add noise to the weighing process.</td><td className="border-t border-border px-4 py-4">Choose a firm, level support and observe the instrument at rest and during normal nearby activity. Relocate or correct the source when the approved check indicates a problem.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Changing heat, sun, or cold air</th><td className="border-t border-border px-4 py-4">Temperature differences can create convection and drift; the heating unit also needs room to dissipate heat.</td><td className="border-t border-border px-4 py-4">Avoid direct sun, heaters, and supply vents. Allow the instrument, pans, check weights, and samples to equilibrate as the approved procedure requires.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Humidity, dust, and contamination</th><td className="border-t border-border px-4 py-4">Humidity and static conditions can affect weighing behavior, while dust and residue can change the test area and create maintenance risk.</td><td className="border-t border-border px-4 py-4">Use the manufacturer&apos;s operating range, keep the location clean, and distinguish a site-control issue from a material-specific sampling or method issue.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        NIST notes that the significance of these influences depends on the balance, environment, and accuracy required. Its guidance also explains why temperature differences between an object, the balance, and the surrounding air can generate convection currents and erroneous mass readings. Use that principle to control meaningful changes in an ordinary quality-control laboratory; do not copy NIST&apos;s high-precision mass-calibration limits into a halogen method without a risk-based justification.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Run a bench survey before installation or relocation</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:font-semibold marker:text-accent">
        <li><strong>Map disturbance sources:</strong> identify doors, windows, HVAC outlets, fans, sunlight paths, hot equipment, washdown, dust-producing work, traffic, and nearby motors or presses. Observe the area during the operating periods that matter, not only when the room is quiet.</li>
        <li><strong>Confirm the support:</strong> select a stable, horizontal bench with enough space to open the lid, load a pan safely, and let heat dissipate. Level the analyzer using its own indicator and feet according to its instructions.</li>
        <li><strong>Check utilities and safety:</strong> retain access to the power connection, respect clearance from heat-sensitive materials, and do not place a heated analyzer in an unsuitable or hazardous environment. Sample hazards require a separate suitability assessment.</li>
        <li><strong>Stabilize before comparison work:</strong> allow the installed instrument and relevant accessories to reach the conditions required by the manufacturer and procedure. Avoid moving a warm sample, a cold pan, or a check weight straight into a sensitive measurement.</li>
        <li><strong>Document the baseline:</strong> record the bench, instrument ID, level status, environmental controls, and the approved checks used after installation or relocation. Treat this as a change-controlled condition, not informal setup knowledge.</li>
      </ol>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">ALZRO AL-1201 halogen moisture analyzer</Link> supports rapid sample-based loss-on-drying work, but the analyzer should be installed and operated only within its documented conditions. A good laboratory location improves control of the measurement conditions; it does not by itself establish the correct temperature, endpoint, sample mass, or result basis for a material.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Verify the installed system instead of relying on the room description</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A location checklist is a prevention tool, not proof that the system is fit for use. After installation, relocation, a significant HVAC change, nearby construction, or a persistent result complaint, follow the laboratory&apos;s approved verification plan. This should distinguish the balance, heater, and whole-instrument checks, because a passing check in one area does not establish every other condition. ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-routine-verification" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">risk-based routine-verification guide</Link> explains those separate assurance layers.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Do not troubleshoot by moving settings first:</strong> if readings become unstable after a room change, protect affected decisions and inspect drafts, vibration, leveling, temperature stability, contamination, and instrument status before changing a validated thermal program.</li>
        <li><strong>Keep an installed-location record:</strong> link the post-installation check result to the instrument, date, procedure, test material or weight, acceptance rule, reviewer, and corrective action where needed.</li>
        <li><strong>Keep method and instrument evidence separate:</strong> a location or instrument check cannot prove the test portion represented the lot, that the mass loss was only water, or that a method remains suitable after the product changes.</li>
      </ul>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Connect the laboratory result to online data without confusing their roles</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A stable laboratory setup matters when loss-on-drying results will be used to develop, check, or investigate an online NIR or microwave trend. But it is only one part of the comparison. The laboratory method characterizes a collected portion; the online system observes moving material at its installed process point. Define the sample point, increments, sealing, timing, transport delay, laboratory preparation, and comparison window before treating a difference as a sensor error. See the <Link href="/resources/online-vs-halogen-moisture-analyzer" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online-versus-halogen selection guide</Link> and the <Link href="/blog/online-moisture-analyzer-reference-sampling-plan" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">online reference-sampling plan</Link> for that workflow.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Place the analyzer on a firm, level, clean indoor bench with controlled airflow and temperature, practical clearance, and no meaningful vibration source. Then verify the installed system with the approved procedure and revisit that evidence after a material location change or abnormal result. For a sample-testing or online-reference workflow, <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">request a sample and method evaluation</Link> with the material, current procedure, laboratory conditions, expected range, and decision the result must support.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://www.nist.gov/system/files/documents/2019/05/14/gmp-10-weighing-operation-factors-20190506.pdf">NIST GMP 10, Understanding Factors Affecting Weighing Operations</SourceLink>. Environmental, thermal-equilibrium, static, air-current, and balance-drift considerations for mass measurements.</li>
        <li><SourceLink href="https://www.nist.gov/system/files/documents/2017/04/28/NISTIR6919.pdf">NISTIR 6919, Balance Calibrations in a Laboratory Environment</SourceLink>. Guidance on levelness, drafts, thermal equilibrium, and minimizing vibration during daily use and calibration.</li>
        <li><SourceLink href="https://www.mt.com/dam/MT-TW/PDFs/HX204_RM_en_30019565J.pdf#page=15">Mettler Toledo HX204 Reference Manual</SourceLink>. Current, model-specific example of moisture-analyzer siting, clearance, level, and environmental-condition guidance; use the relevant analyzer manual for final requirements.</li>
        <li><SourceLink href="https://www.nist.gov/news-events/news/2024/06/considerations-class-ii-scale-applications">NIST, Considerations for Class II Scale Applications</SourceLink>. Explains why air movement, vibration, nearby moving equipment, and support structure can affect scale accuracy.</li>
      </ul>
    </>
  );
}

function HalogenSamplePansAndLoadingArticle() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold text-primary">The pan is part of the method, not a neutral container</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A halogen analyzer reports the mass lost from the prepared test portion under the selected heating programme. ASTM <SourceLink href="https://store.astm.org/e1868-26.html">E1868</SourceLink> describes thermogravimetric loss on drying as mass driven off under specified temperature and time conditions, and explicitly says the method does not identify that lost material. The pan, any filter or liner, the tare sequence, the sample mass, and how the sample is spread can all affect the thermal exposure and the starting mass. Control them in the approved procedure rather than treating them as operator preference.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Use the analyzer manufacturer&apos;s approved pan geometry and accessories first. Then demonstrate that the chosen arrangement supports the material-specific result and decision. The ALZRO AL-1201 product specification identifies a 90 mm stainless-steel pan, but it does not establish a universal portion mass, filter choice, or loading pattern. Those settings need evidence for the actual product, reporting basis, heating programme, and endpoint.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Choose accessories by sample behaviour, then verify the method</h2>
      <div className="mb-8 overflow-x-auto rounded-sm border border-border">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-primary text-white">
            <tr><th className="px-4 py-3 font-semibold">Loading arrangement</th><th className="px-4 py-3 font-semibold">When it can be considered</th><th className="px-4 py-3 font-semibold">What must still be demonstrated</th></tr>
          </thead>
          <tbody className="text-primary/80">
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Approved disposable pan</th><td className="border-t border-border px-4 py-4">Routine solids, granules, powders, or other material that can be spread without an accessory.</td><td className="border-t border-border px-4 py-4">Correct pan size and tare, representative portioning, even coverage, repeatability, and suitability of the thermal programme.</td></tr>
            <tr className="bg-surface"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Reusable pan</th><td className="border-t border-border px-4 py-4">Only where the instrument documentation and controlled procedure allow it, and cleaning and inspection are adequately controlled.</td><td className="border-t border-border px-4 py-4">No residue, cleaning-agent effect, damage, changed buoyancy behaviour, or carryover that compromises the stated method.</td></tr>
            <tr className="bg-white"><th className="border-t border-border px-4 py-4 font-semibold text-primary">Glass-fiber filter or liner</th><td className="border-t border-border px-4 py-4">Liquid, pasty, melting, fatty, reflective, or skin-forming material when a compatible approved method calls for it.</td><td className="border-t border-border px-4 py-4">The filter count, tare procedure, interaction with the material, drying curve, endpoint, and comparator or precision evidence.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The distinction is practical, not cosmetic. Sartorius&apos;s MA160 instructions call for the model&apos;s disposable pans and warn that reused pans can retain sample or cleaning-agent residues; they also describe glass-fiber filters as a way to distribute suitable liquid, pasty, melting, fatty, or skin-forming samples. <SourceLink href="https://shop.sartorius.com/medias/Sartorius-Moisture-Analyzer.pdf?context=bWFzdGVyfGRvY3VtZW50c3w4NDA3Njc2fGFwcGxpY2F0aW9uL3BkZnxhREUxTDJneU5DODVOakl5TWpVME1UVTNPRFUwfGQyZmY3Zjk2NTRkYjY3NTU1ZjQ2NTEwMjg2NDE1YmNiMWY2NzAwMWFjOThhNDQzZjJiOWUzNGYzNGMxYjVhMjY">That model-specific guidance</SourceLink> is evidence for the general risk, not a substitute for the ALZRO instrument manual or a validated local method.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Control portion mass and layer geometry together</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        More material is not automatically a better test portion. A very small portion may fail to represent a heterogeneous material, while a deep or uneven layer can heat and dry differently from a thin, even layer. A METTLER TOLEDO moisture-analyzer manual describes this trade-off: excessive mass extends drying, whereas too little mass can be unrepresentative; it recommends even coverage of the pan and treats its stated 3–5 g quantity as practical model guidance. <SourceLink href="https://www.mt.com/dam/P5/labtec/05_Moisture_Analyzer/02_Advanced_Line/03_Documents/03_Operating_Instructions/MJ33-BA-en.pdf">Read the MJ33 instructions</SourceLink> as an example, not as a transferable setting for every analyzer or material.
      </p>
      <ul className="mb-6 list-disc space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:text-accent">
        <li><strong>Portion representativeness:</strong> define how the laboratory portion is selected or reduced from the batch, lot, or process sample before deciding its pan mass.</li>
        <li><strong>Mass target or range:</strong> state the allowed initial mass, including whether the analyzer should warn or block a run outside that range.</li>
        <li><strong>Distribution:</strong> spread suitable material to the documented coverage and depth without losing fines, segregating particles, or compressing a sample that should remain loose.</li>
        <li><strong>Material changes:</strong> reassess the loading method after a change in grade, particle size, viscosity, fat level, formulation, or expected moisture range.</li>
      </ul>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Do not use a filter to hide an unsuitable method. A filter can improve distribution or prevent a suitable sample from beading or forming a surface skin, but it can also change the tare and heat transfer. Record its exact type, count, conditioning if any, and tare sequence. For volatile, flammable, reactive, toxic, or dust-forming samples, stop before loading and apply the material and instrument safety review in ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-safety-volatile-samples" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">heated-sample safety guide</Link>.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Use a repeatable loading sequence</h2>
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-base leading-relaxed text-primary/80 marker:font-semibold marker:text-accent">
        <li><strong>Confirm the controlled method:</strong> verify the material, method revision, pan and accessory type, loading mass target, programme, endpoint, reporting basis, and any required safety controls.</li>
        <li><strong>Prepare one representative test portion:</strong> follow the defined sampling, sealing, mixing, reduction, and hold-time controls. Do not leave hygroscopic or volatile material exposed while preparing other tests.</li>
        <li><strong>Place and tare the complete assembly:</strong> use the exact pan, filter, or liner combination specified by the method. Let the analyzer complete the approved tare step before adding sample.</li>
        <li><strong>Load gently and distribute consistently:</strong> add material without scattering or spilling it into the chamber, then spread it as the approved method describes. Keep the lid open only as long as necessary.</li>
        <li><strong>Check the starting mass and start promptly:</strong> investigate an out-of-range mass rather than silently continuing. Close the hood and begin the run without avoidable delay.</li>
        <li><strong>Record exceptions:</strong> retain the initial mass, accessory use, observed behaviour such as melting, spatter, or crusting, and any repeat or deviation according to the quality procedure.</li>
      </ol>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        The sample itself can change during the weigh-and-start interval. NIST&apos;s analytical-balance guidance discusses strategies to minimize evaporation and other sample losses during mass determination. <SourceLink href="https://www.nist.gov/publications/use-analytical-balances">Its balance-use reference</SourceLink> supports controlling this interval, but it does not prescribe a universal maximum time for every moisture sample. Set that time from material evidence and verify it where the decision risk warrants.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Verify the loading method separately from the analyzer checks</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        A passed mass or heater check supports the instrument condition; it does not prove that a particular pan arrangement, filter, or portion mass is suitable for the material. Establish the loading procedure with independently prepared portions across the intended operating range. Review repeatability, drying curves, visible residue or crusting, run time, and—when the decision needs it—comparison to the applicable approved method. Keep a changed pan type, filter supplier, loading mass range, or sample distribution rule under method change control.
      </p>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        ALZRO&apos;s <Link href="/blog/halogen-moisture-analyzer-repeatability-reproducibility" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">repeatability and intermediate-precision guide</Link> explains how to study independently prepared portions, while the separate <Link href="/blog/halogen-moisture-analyzer-routine-verification" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">routine-verification plan</Link> covers weighing, heating, and whole-system checks. Use both layers, along with the core <Link href="/blog/halogen-moisture-analyzer-sample-preparation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sample-preparation workflow</Link>, rather than letting a tidy pan stand in for complete method control.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Recommendation</h2>
      <p className="mb-6 text-base leading-relaxed text-primary/80">
        Start with the instrument-approved pan and accessory set, then lock the tare, portion mass, and distribution into a material-specific method. Use disposable pans or filters only when the selected equipment and evidence support them; never import another manufacturer&apos;s mass, layer, or accessory setting without a study. An <Link href="/products/halogen-moisture-analyzer-al-1201" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">ALZRO halogen moisture analyzer</Link> can support rapid loss-on-drying work, but the method defines the result. For an uncertain sample behaviour or pan-loading problem, request a <Link href="/contact?type=recommendation" className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-primary">sample and method evaluation</Link> with the material, current pan or filter, preparation route, programme, endpoint, and the decision the result must support.
      </p>

      <h2 className="mb-4 mt-10 text-2xl font-bold text-primary">Sources</h2>
      <ul className="mb-8 list-disc space-y-3 pl-6 text-sm leading-relaxed text-primary/80 marker:text-accent">
        <li><SourceLink href="https://store.astm.org/e1868-26.html">ASTM E1868-26, Standard Test Method for Loss-On-Drying by Thermogravimetry</SourceLink>. Defines thermogravimetric loss on drying as mass lost under specified conditions and notes that the method does not identify the lost material.</li>
        <li><SourceLink href="https://shop.sartorius.com/medias/Sartorius-Moisture-Analyzer.pdf?context=bWFzdGVyfGRvY3VtZW50c3w4NDA3Njc2fGFwcGxpY2F0aW9uL3BkZnxhREUxTDJneU5DODVOakl5TWpVME1UVTNPRFUwfGQyZmY3Zjk2NTRkYjY3NTU1ZjQ2NTEwMjg2NDE1YmNiMWY2NzAwMWFjOThhNDQzZjJiOWUzNGYzNGMxYjVhMjY">Sartorius MA160 Operating Instructions</SourceLink>. Model-specific guidance on disposable pans, sample distribution, filters, tare steps, and safe removal of hot pans.</li>
        <li><SourceLink href="https://www.mt.com/dam/P5/labtec/05_Moisture_Analyzer/02_Advanced_Line/03_Documents/03_Operating_Instructions/MJ33-BA-en.pdf">METTLER TOLEDO MJ33 Operating Instructions</SourceLink>. Model-specific examples on sample mass, even pan coverage, and filters for liquid, melting, fatty, reflective, or skin-forming samples.</li>
        <li><SourceLink href="https://www.nist.gov/publications/use-analytical-balances">NIST, Use of Analytical Balances</SourceLink>. Analytical-balance context for reducing evaporation and other losses during mass determination.</li>
      </ul>
    </>
  );
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const paragraphs = getArticleContent(slug);
  const isHalogenMethodArticle = slug === "halogen-moisture-analyzer-method-development-validation";
  const isHalogenEndpointSettingsArticle = slug === "halogen-moisture-analyzer-endpoint-settings";
  const isHalogenMethodTransferArticle = slug === "halogen-moisture-analyzer-method-transfer";
  const isHalogenTroubleshootingArticle = slug === "halogen-moisture-analyzer-troubleshooting-unexpected-results";
  const isHalogenSafetyVolatileSamplesArticle = slug === "halogen-moisture-analyzer-safety-volatile-samples";
  const isHalogenSamplePreparationArticle = slug === "halogen-moisture-analyzer-sample-preparation";
  const isHalogenCleaningMaintenanceArticle = slug === "halogen-moisture-analyzer-cleaning-maintenance";
  const isHalogenDataIntegrityArticle = slug === "halogen-moisture-analyzer-data-integrity-records";
  const isHalogenMeasurementUncertaintyArticle = slug === "halogen-moisture-analyzer-measurement-uncertainty";
  const isHalogenLaboratoryLocationArticle = slug === "halogen-moisture-analyzer-laboratory-location";
  const isHalogenSamplePansAndLoadingArticle = slug === "halogen-moisture-analyzer-sample-pans-loading";
  const isPlasticResinMoistureTestingArticle = slug === "plastic-resin-moisture-testing-halogen-vs-water-methods";
  const isHalogenRoutineVerificationArticle = slug === "halogen-moisture-analyzer-routine-verification";
  const isHalogenVsKarlFischerArticle = slug === "halogen-moisture-analyzer-vs-karl-fischer";
  const isHalogenVsOvenDryingArticle = slug === "halogen-moisture-analyzer-vs-oven-drying";
  const isOnlineReferenceSamplingArticle = slug === "online-moisture-analyzer-reference-sampling-plan";
  const isWetBasisDryBasisArticle = slug === "wet-basis-dry-basis-loss-on-drying-reporting";
  const isHalogenRepeatabilityReproducibilityArticle = slug === "halogen-moisture-analyzer-repeatability-reproducibility";

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "https://www.alzro.com" },
          { name: "Blog", url: "https://www.alzro.com/blog" },
          {
            name: post.title,
            url: `https://www.alzro.com/blog/${slug}`,
          },
        ])}
      />

      <PageBanner
        image={siteImages.blogBanner}
        label={post.category}
        title={post.title}
        className="pb-16"
        headerSlot={
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-1 text-sm text-white/50 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
        }
      >
        <div className="mt-6 flex items-center gap-4 text-sm text-white/50">
          <span>{post.author}</span>
          <span>·</span>
          <span>{formatDate(post.publishedAt)}</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>
      </PageBanner>

      <Section>
        <article className="mx-auto max-w-3xl">
          <p className="text-lg leading-relaxed text-muted font-medium mb-8">
            {post.excerpt}
          </p>
          {slug === "wood-fiberboard-hot-press-moisture-control" ? (
            <WoodFiberboardArticle />
          ) : isHalogenSamplePansAndLoadingArticle ? (
            <HalogenSamplePansAndLoadingArticle />
          ) : isHalogenMethodTransferArticle ? (
            <HalogenMethodTransferArticle />
          ) : isHalogenTroubleshootingArticle ? (
            <HalogenTroubleshootingArticle />
          ) : isHalogenRepeatabilityReproducibilityArticle ? (
            <HalogenRepeatabilityReproducibilityArticle />
          ) : isHalogenEndpointSettingsArticle ? (
            <HalogenEndpointSettingsArticle />
          ) : isHalogenSafetyVolatileSamplesArticle ? (
            <HalogenSafetyVolatileSamplesArticle />
          ) : slug === "wet-basis-dry-basis-loss-on-drying-reporting" ? (
            <WetBasisDryBasisReportingArticle />
          ) : slug === "online-moisture-analyzer-reference-sampling-plan" ? (
            <OnlineMoistureReferenceSamplingArticle />
          ) : slug === "halogen-moisture-analyzer-vs-oven-drying" ? (
            <HalogenVsOvenDryingArticle />
          ) : slug === "halogen-moisture-analyzer-vs-karl-fischer" ? (
            <HalogenVsKarlFischerArticle />
          ) : slug === "halogen-moisture-analyzer-sample-preparation" ? (
            <HalogenSamplePreparationArticle />
          ) : isHalogenCleaningMaintenanceArticle ? (
            <HalogenCleaningMaintenanceArticle />
          ) : isHalogenDataIntegrityArticle ? (
            <HalogenDataIntegrityArticle />
          ) : isHalogenMeasurementUncertaintyArticle ? (
            <HalogenMeasurementUncertaintyArticle />
          ) : isHalogenLaboratoryLocationArticle ? (
            <HalogenAnalyzerLaboratoryLocationArticle />
          ) : isPlasticResinMoistureTestingArticle ? (
            <PlasticResinMoistureTestingArticle />
          ) : slug === "halogen-moisture-analyzer-routine-verification" ? (
            <HalogenRoutineVerificationArticle />
          ) : slug === "halogen-moisture-analyzer-method-development-validation" ? (
            <HalogenMethodDevelopmentArticle />
          ) : slug === "dextrin-moisture-control-predrying-conversion-cooling" ? (
            <DextrinMoistureControlArticle />
          ) : slug === "green-petroleum-coke-moisture-control-calcination" ? (
            <GreenPetroleumCokeMoistureArticle />
          ) : slug === "cocoa-powder-moisture-control-milling-packing" ? (
            <CocoaPowderMoistureControlArticle />
          ) : slug === "ammonium-phosphate-granule-moisture-dryer-cooler" ? (
            <AmmoniumPhosphateGranuleMoistureArticle />
          ) : slug === "kaolin-moisture-control-filter-cake-spray-drying" ? (
            <KaolinMoistureControlArticle />
          ) : slug === "wood-pellet-moisture-control-dryer-bagging-storage" ? (
            <WoodPelletMoistureControlArticle />
          ) : slug === "granular-urea-moisture-control-cooling-caking" ? (
            <GranularUreaMoistureControlArticle />
          ) : slug === "glass-batch-silica-sand-moisture-control" ? (
            <GlassBatchSilicaSandMoistureArticle />
          ) : slug === "glass-fiber-roving-drying-moisture-control" ? (
            <GlassFiberRovingDryingArticle />
          ) : slug === "carbon-black-pellet-drying-moisture-control" ? (
            <CarbonBlackPelletDryingArticle />
          ) : slug === "sinter-mix-moisture-control-granulation-permeability" ? (
            <SinterMixMoistureControlArticle />
          ) : slug === "foundry-green-sand-moisture-control-compactability" ? (
            <FoundryGreenSandMoistureControlArticle />
          ) : slug === "dried-noodle-moisture-control-drying-curve" ? (
            <DriedNoodleMoistureControlArticle />
          ) : slug === "calcium-carbonate-moisture-control-polymer-compounding" ? (
            <CalciumCarbonatePolymerCompoundingArticle />
          ) : slug === "viscose-staple-fiber-moisture-regain-control" ? (
            <ViscoseStapleFiberMoistureRegainArticle />
          ) : slug === "ceramic-press-feed-moisture-silo-equalization" ? (
            <CeramicPressFeedMoistureArticle />
          ) : slug === "gypsum-calcination-free-water-crystal-water-control" ? (
            <GypsumCalcinationMoistureArticle />
          ) : slug === "precipitated-silica-moisture-rubber-compounding" ? (
            <PrecipitatedSilicaMoistureRubberCompoundingArticle />
          ) : slug === "wheat-tempering-moisture-control-roller-milling" ? (
            <WheatTemperingMoistureControlArticle />
          ) : slug === "wood-chip-boiler-fuel-moisture-control-wet-basis" ? (
            <WoodChipBoilerFuelMoistureArticle />
          ) : slug === "soda-ash-moisture-control-post-dryer-caking" ? (
            <SodaAshMoistureControlArticle />
          ) : slug === "green-coffee-moisture-control-drying-storage" ? (
            <GreenCoffeeMoistureControlArticle />
          ) : slug === "animal-feed-pellet-moisture-control-cooling-storage" ? (
            <AnimalFeedPelletMoistureControlArticle />
          ) : slug === "pvc-resin-moisture-control-dryer-discharge-compounding" ? (
            <PvcResinMoistureControlArticle />
          ) : slug === "spray-dried-detergent-powder-moisture-control-post-tower" ? (
            <SprayDriedDetergentPowderMoistureArticle />
          ) : slug === "rpet-flake-drying-moisture-control-before-extrusion" ? (
            <RpetFlakeDryingMoistureControlArticle />
          ) : slug === "coal-conveyor-moisture-control-microwave-measurement" ? (
            <CoalConveyorMoistureControlArticle />
          ) : slug === "milk-powder-moisture-control-spray-dryer-fluid-bed" ? (
            <MilkPowderMoistureControlArticle />
          ) : slug === "alumina-hydrate-filter-cake-moisture-calciner-feed" ? (
            <AluminaHydrateFilterCakeMoistureArticle />
          ) : slug === "cement-raw-mill-feed-moisture-control" ? (
            <CementRawMillFeedMoistureArticle />
          ) : slug === "iron-ore-pelletizing-moisture-control-green-pellets" ? (
            <IronOrePelletizingMoistureControlArticle />
          ) : slug === "sugar-beet-pulp-drying-moisture-control-pelletizing" ? (
            <SugarBeetPulpDryingMoistureArticle />
          ) : slug === "ddgs-dryer-discharge-moisture-control-ethanol-coproducts" ? (
            <DdgsDryerDischargeMoistureArticle />
          ) : slug === "paddy-rice-drying-moisture-control-storage-milling" ? (
            <PaddyRiceDryingMoistureArticle />
          ) : (
            paragraphs.map((paragraph, i) => (
              <p key={i} className="mb-6 text-base leading-relaxed text-primary/80">
                {paragraph}
              </p>
            ))
          )}
          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-sm bg-surface px-3 py-1 text-xs font-medium text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>
      </Section>

      <CTASection
        headline={
          isOnlineReferenceSamplingArticle
            ? "Need a Measurement Plan Review?"
            : isWetBasisDryBasisArticle
              ? "Need a Measurement-Basis Review?"
            : isHalogenMethodArticle || isHalogenMethodTransferArticle || isHalogenSamplePreparationArticle || isHalogenCleaningMaintenanceArticle || isHalogenRoutineVerificationArticle || isHalogenVsKarlFischerArticle || isHalogenVsOvenDryingArticle || isHalogenTroubleshootingArticle || isHalogenLaboratoryLocationArticle
              ? "Need a Method Evaluation?"
              : "Need Help with Your Application?"
        }
        description={
          isOnlineReferenceSamplingArticle
            ? "Share the material, current comparator method, moisture range, and quality decision. We can help assess a suitable sampling and measurement workflow."
            : isWetBasisDryBasisArticle
              ? "Share the material, specification wording, current method, reporting basis, and intended decision. We can help assess a suitable workflow."
            : isHalogenMethodArticle || isHalogenMethodTransferArticle || isHalogenSamplePreparationArticle || isHalogenCleaningMaintenanceArticle || isHalogenRoutineVerificationArticle || isHalogenVsKarlFischerArticle || isHalogenVsOvenDryingArticle || isHalogenTroubleshootingArticle || isHalogenLaboratoryLocationArticle
              ? "Share the material, current comparator method, moisture range, and quality decision. We can help assess a suitable sample-testing workflow."
              : "Share your material, measurement point, and moisture target, and we can help you judge whether online measurement is a good fit."
        }
        primaryLabel={
          isOnlineReferenceSamplingArticle
            ? "Request Measurement Review"
            : isWetBasisDryBasisArticle
              ? "Request Basis Review"
            : isHalogenMethodArticle || isHalogenMethodTransferArticle || isHalogenSamplePreparationArticle || isHalogenCleaningMaintenanceArticle || isHalogenRoutineVerificationArticle || isHalogenVsKarlFischerArticle || isHalogenVsOvenDryingArticle || isHalogenTroubleshootingArticle || isHalogenLaboratoryLocationArticle
              ? "Request Method Evaluation"
              : "Talk to Engineer"
        }
        primaryHref={
          isHalogenMethodArticle || isHalogenMethodTransferArticle || isHalogenSamplePreparationArticle || isHalogenCleaningMaintenanceArticle || isHalogenRoutineVerificationArticle || isHalogenVsKarlFischerArticle || isHalogenVsOvenDryingArticle || isHalogenTroubleshootingArticle || isHalogenLaboratoryLocationArticle || isOnlineReferenceSamplingArticle || isWetBasisDryBasisArticle
            ? "/contact?type=recommendation"
            : "/contact?type=engineer"
        }
      />
    </>
  );
}
