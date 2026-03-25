import { FiCheckCircle, FiClock, FiGrid, FiShield, FiSmartphone, FiVolume2, FiWifi } from 'react-icons/fi'
import styles from './Devices.module.css'

const DEVICE_CARDS = [
	{
		id: 'soundbox',
		icon: FiVolume2,
		title: 'Soundbox',
		description:
			'Instant audio confirmations for every successful payment, built for busy counters and high-footfall stores.',
		points: ['Loud dual-tone alerts', 'Battery backup up to 24 hours', 'Works over 4G and Wi-Fi'],
	},
	{
		id: 'qr',
		icon: FiGrid,
		title: 'QR Codes',
		description:
			'Static and dynamic QR acceptance that works across all major UPI apps with real-time settlement visibility.',
		points: ['Tamper-resistant stickers', 'One-tap reconciliation', 'Instant success confirmation'],
	},
	{
		id: 'app',
		icon: FiSmartphone,
		title: 'Merchant App',
		description:
			'Accept, track, and manage payments from your phone with detailed daily reports and payout status.',
		points: ['Live transaction feed', 'Shared staff access', 'Fast refund initiation'],
	},
]

const SIGNALS = [
	{ icon: FiShield, text: 'Enterprise-grade security' },
	{ icon: FiWifi, text: 'Always-online fallback routing' },
	{ icon: FiClock, text: 'Sub-second confirmation loop' },
]

export default function Devices() {
	return (
		<section id="devices" className={styles.section}>
			<div className="si">
				<div className={`reveal ${styles.header}`}>
					<div className="sec-tag center">Devices & On-ground Enablement</div>
					<h2 className="sec-title">Hardware that feels invisible, reliability that does not</h2>
					<p className="sec-sub">
						We redesigned the device experience to focus on clarity, speed, and confidence at the point of payment.
					</p>
				</div>

				<div className={`reveal ${styles.layout}`}>
					<aside className={styles.showcase} aria-label="Device capability highlight">
						<div className={styles.shell}>
							<div className={styles.shellGlow} />
							<div className={styles.badge}>Live Merchant Setup</div>
							<h3>One dashboard for every storefront device</h3>
							<p>
								Pair and monitor Soundboxes, QR stickers, and app users from one control plane with role-based permissions.
							</p>

							<div className={styles.signalGrid}>
								{SIGNALS.map(({ icon: Icon, text }) => (
									<div key={text} className={styles.signalItem}>
										<Icon aria-hidden="true" />
										<span>{text}</span>
									</div>
								))}
							</div>

							<div className={styles.statusRail}>
								<div>
									<span className={styles.kicker}>Active devices</span>
									<strong>4,280</strong>
								</div>
								<div>
									<span className={styles.kicker}>Success ratio</span>
									<strong>99.92%</strong>
								</div>
								<div>
									<span className={styles.kicker}>Avg ack time</span>
									<strong>280ms</strong>
								</div>
							</div>
						</div>
					</aside>

					<div className={styles.cards}>
						{DEVICE_CARDS.map(({ id, icon: Icon, title, description, points }) => (
							<article key={id} className={styles.card}>
								<div className={styles.cardTop}>
									<span className={styles.iconWrap}>
										<Icon aria-hidden="true" />
									</span>
									<h3>{title}</h3>
								</div>
								<p>{description}</p>
								<ul>
									{points.map((point) => (
										<li key={point}>
											<FiCheckCircle aria-hidden="true" />
											<span>{point}</span>
										</li>
									))}
								</ul>
							</article>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}
