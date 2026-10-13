import Yoga from '../../public/images/Yoga.jpg';
import DSA from '../../public/images/DSA.png';
import Pfalzmeister from '../../public/images/pfalzmeister.png';
import Turnen from '../../public/images/Gerätturnen.png';
import Volleyball from '../../public/images/Volleyball.jpg';
import VolleyballTVL from '../../public/images/Volleyball-TVL.jpg';
import Kerwe from '../../public/images/Kerweplakat.jpg';
import EmiliaBecker from '../../public/images/Emilia-Becker.jpg';
import HelferGesucht from '../../public/images/Helfer-gesucht.jpg';
import Putzaktion from '../../public/images/Putzaktion-Geraeteraum.jpg';
import PfalzCupSpiegel from '../../public/images/Pfalz-Cup-Medaillenspiegel.jpg';
import GeraetturnenPfalzCup from '../../public/images/Geraetturnen-Pfalz-Cup.jpg';
import SandraSchneider from '../../public/images/Sandra-Schneider.jpg';
import CardVertical from '../components/CardVertical';

export default function Home() {
	return (
		<div className='mx-auto w-full max-w-6xl'>
			<h1 className='mb-8 text-center text-3xl font-bold tracking-tight md:text-4xl'>Neuigkeiten</h1>
			<div className='grid grid-cols-1 items-start gap-8 xl:grid-cols-2'>
				<CardVertical
					featured
					title='Emilia Becker deutschlandweit Top'
					text={
						<>
							<p>
								Emilia Becker (TV Lemberg) gehört auf den Mittelstrecken zu den schnellsten
								Nachwuchsläuferinnen in ganz Deutschland.
							</p>
							<p>
								Im Rahmen des IRT-Läufermeetings in Föhren gewann Emilia die Silbermedaille bei
								den Rheinland-Pfalz-Meisterschaften der Jugend U16 im 5-km-Straßenlauf. Mit einer
								persönlichen Bestzeit von 18:34 Minuten nimmt Emilia Becker derzeit den fünften
								Platz in der nationalen W14-Bestenliste des Deutschen Leichtathletik-Verbandes
								ein.
							</p>
							<p>
								Deutschlandweit ist die junge Sportlerin auf der 2000-Meter-Strecke mit 6:36,13
								Minuten, gelaufen Anfang September beim Flutlicht-Meeting in Trier, sogar die
								schnellste Nachwuchsläuferin.
							</p>
							<p>
								Auf Platz vier über 3000 Meter der DLV-W14-Bestenliste rangiert Emilia mit einer
								Zeit von 10:35,60 Minuten, aufgestellt am 1. August in Sindelfingen.
							</p>
							<p>
								Mit 2:19,33 Minuten im 800-Meter-Lauf und Rang elf im nationalen Vergleich gehört
								Emilia Becker auch bei den zwei Stadionrunden zu den Top-Jugendläuferinnen.
							</p>
							<p>Der Turnverein gratuliert recht herzlich zu den großartigen Erfolgen in der Saison 2026.</p>
							<p className='text-sm'>Foto: © Iris Hensel</p>
						</>
					}
					image={EmiliaBecker}
					imageAlt='Emilia Becker beim Lauf'
				/>

				<CardVertical
					featured
					title='Sandra Schneider zweifache Deutsche Meisterin'
					image={SandraSchneider}
					imageAlt='Sandra Schneider mit Urkunde und Medaillen'
					text={
						<>
							<p>
								Sandra Schneider ist Deutsche Meisterin in den LSW-Spezialsport-Disziplinen
								Schleuderballwerfen und Steinstoß-Dreikampf.
							</p>
							<p>
								Bei den internationalen Deutschen Meisterschaften am 27. September 2026 in Heuchelheim
								war die 37-jährige Leichtathletin erstmals am Start und gewann den Steinstoß-Dreikampf
								der Altersklasse W35 mit einer Gesamtweite von 22,11 Meter vor Sarah Hahn (TSV
								Iggelheim), die 18,66 Meter erzielte. Der Wettkampf umfasste drei Würfe mit drei
								verschieden schweren Gewichten (3&nbsp;kg – 5&nbsp;kg – 7,5&nbsp;kg). Die
								Dreikampfwertung erfolgte durch Addition der besten Versuche pro Gerätegewicht.
							</p>
							<p>
								Zwei Stunden später beim Schleuderballwerfen siegte abermals Sandra Schneider (TV
								Lemberg) mit einem Wurf von 38 Meter im letzten Versuch, wobei alle vorherigen fünf
								Würfe immer deutlich über 34 Meter lagen und ebenfalls für den Sieg gereicht hätten.
								Die deutsche W35-Vizemeisterin Sarah Hahn (TSV Iggelheim) schleuderte den 1&nbsp;kg-Ball
								auf 31,41 Meter.
							</p>
						</>
					}
				/>

				{/* Lemberger Kerweparty */}
				<CardVertical
					title='Lemberger Kerweparty'
					text={
						<>
							<p className='font-bold'>Samstag, 24. Oktober 2026 · Freizeithalle Lemberg</p>
							<p>Einlass ab 19:30 Uhr · Eintritt 6 €</p>
							<p>
								Ab 20 Uhr spielt 4Owl (Julian Eulberg &amp; Selina Sophie Verling), danach legt
								DJ Booze auf. SV Lemberg und TV Lemberg laden herzlich ein.
							</p>
						</>
					}
					image={Kerwe}
					link='https://kerwe.lemberg-pfalz.info/'
					linkText='Zur Kerwe-Homepage'
				/>

				<CardVertical
					title='Helfer*in gesucht'
					text={
						<>
							<p>Gerne auch Eltern, Freunde, Geschwister – es sind keine Vorkenntnisse nötig.</p>
							<ul>
								<li>Kinderturnen</li>
								<li>Kinder-Leichtathletik</li>
								<li>Geräteturnen weiblich</li>
								<li>etc.</li>
							</ul>
							<p className='font-bold'>Bei Interesse: 0176 40049590</p>
						</>
					}
					image={HelferGesucht}
				/>

				<CardVertical
					title='Putzaktion Geräteraum'
					text={
						<>
							<p>
								Unser Geräteraum braucht eine gründliche Reinigung und Ordnung. Deshalb möchten
								wir gemeinsam aufräumen, ausmisten und alles wieder auf Vordermann bringen.
							</p>
							<p>
								<span className='font-bold'>Freitag, 6. November ab 19:30 Uhr</span> räumen wir
								den Geräteraum aus, weiter geht es am{' '}
								<span className='font-bold'>Samstag, 7. November um 14 Uhr</span>.
							</p>
							<p>
								Neben dem Putzen soll das gemeinsame Miteinander nicht zu kurz kommen – wir
								möchten den Nachmittag in geselliger Runde verbringen und Pizza bestellen.
							</p>
							<p>Bitte gebt die Info auch an eure Gruppen bzw. Mitglieder weiter.</p>
						</>
					}
					image={Putzaktion}
				/>

				<CardVertical
					title='Pfalz-Cup und Landesbestenkämpfe'
					text={
						<p>
							Sechs Mannschaften, vier dritte Plätze sowie ein vierter und ein fünfter Platz –
							das Trainerteam ist stolz auf alle Turnerinnen!
						</p>
					}
					image={PfalzCupSpiegel}
				/>

				<CardVertical
					featured
					title='Turnriegen erfolgreich beim Pfalz-Cup'
					image={GeraetturnenPfalzCup}
					imageAlt='Gerätturnerinnen des TV Lemberg beim Pfalz-Cup'
					text={
						<>
							<p>
								Zwanzig junge Gerätturnerinnen und das Trainerteam Petra McPherson, Lena Dausmann,
								Anna-Lena Resch und Jürgen Birner vertraten erfolgreich den Turnverein bei den
								Landesbestenkämpfen 2026 und dem Pfalz-Cup des Pfälzischen Turnerbundes am 20.
								September in der Zweibrücker Westpfalzhalle.
							</p>
							<p>
								Die beiden TVL-Riegen der Jahrgänge 2018/19 erturnten den vierten und fünften Platz.
								Die beiden Teams im Jahrgang 2014 und jünger belegten jeweils den dritten Platz. Dies
								gelang auch den Gerätturnerinnen im jahrgangsoffenen Bereich:
							</p>
							<p className='font-bold'>Landesbestenkämpfe Pflicht-Vierkampf (jahrgangsoffen)</p>
							<ol>
								<li>SG Hatzenbühl-Edenkoben – 180,700 Punkte</li>
								<li>TV Dürkheim 1860 – 174,700 Punkte</li>
								<li>TV 1891 Lemberg – 167,550 Punkte</li>
							</ol>
							<p className='font-bold'>Pfalz-Cup Pflicht-Vierkampf (jahrgangsoffen)</p>
							<ol>
								<li>VT Zweibrücken 1861/97 – 200,000 Punkte</li>
								<li>TSG Haßloch e.V. – 197,550 Punkte</li>
								<li>TV 1891 Lemberg – 191,700 Punkte</li>
							</ol>
							<p>
								Als Kampfrichterinnen waren Svenja Neef und Anna-Lena Resch für den Turnverein im
								Einsatz.
							</p>
						</>
					}
				/>

				{/* Volleyball */}
				<CardVertical
					featured
					title='Volleyball-Einsteigerliga weiblich'
					image={VolleyballTVL}
					imageAlt='Volleyballmannschaft TVL'
					text={
						<>
							<p>
								Der Turnverein Lemberg führt weiterhin mit weißer Weste die Einsteigerliga des
								Volleyball- Verbandes Pfalz an. Ungeschlagen und ohne Satzverlust steht das Frauenteam
								nach dem siebten Spiel an der Tabellenspitze.
							</p>
							<p>
								Der vergangene Doppelspieltag fand in Landau statt. Erster Gegner war der VC Hainfeld,
								ein Verein mit 40jähriger Volleyballgeschichte und war in dieser Zeit schon häufig auf
								den TV Lemberg getroffen, der dieses Mal als klarer 2:0-Sieger vom Spielfeld ging. „Im
								ersten Satz spielten die Mädels wie aus einem Guss, mit sehr guten Aufschlägen konnte
								der VC unter Druck gesetzt werden. Und wenn doch mal was zurückkam, dann wurden mit
								guten Spielzügen der Punkt fast immer erzielt“, beschreibt Trainer Axel Klug den
								Satzverlauf, der deutlich mit 25:05 Bällen für den TV Lemberg endete. Mit dem
								Seitenwechsel hatte das Trainerduo, zudem Bernd Herrmann gehört, den Ersatzspielerinnen
								zu mehr Spielpraxis verholfen. Die Wechsel rächten sich anfangs, da die eintrainierten
								Abläufe nicht mehr stimmten. Zahlreiche individuelle Fehler luden die Gegnerinnen zum
								Mitspielen und Punkten ein. Dennoch bestand zu keiner Zeit die Gefahr des Satzverlustes
								und der TV Lemberg gewann mit 25:14 Bällen.
							</p>
							<p>
								Im zweiten Spiel des Tages stand der TV Kirrweiler am Netz gegenüber. Trotz einer eher
								mäßigen Leistung aufgrund von Trainingsrückständen durch Abistress und Krankheit konnten
								die Volleyballerinnen des TV Lemberg beide Sätze mit jeweils 25:15 Bällen klar gewinnen.
								Der nächste Spieltag findet am 01. März beim Tabellenzweiten, dem SC Mutterstadt statt.
							</p>
						</>
					}
				/>

				{/* Volleyball */}
				<CardVertical
					featured
					title='Volleyball - Erfolgreicher Neustart'
					image={Volleyball}
					imageAlt='Volleyballmannschaft'
					text={
						<>
							<p>
								Baggern, pritschen, schmettern, blocken - Beim TVL wird wieder aktiv Volleyball
								gespielt. Seit Anfang Dezember 2025 findet eine Tradition ihre Fortsetzung. Was im
								Oktober 1980 mit über dreißig Volleyball-Begeisterte und einem einfach auf circa 2,30m
								Höhe gespannten Seil in unserer Turnhalle begann, dann zwischenzeitlich in den 90er
								Jahren bis hin zum Aufstieg in die Verbandsliga führte, war 2024 kurzzeitig zu Ende
								gegangen.
							</p>
							<p>
								Elf junge Volleyballerinnen nahmen nach trainingsreichen Wochen einen neuen Anlauf und
								spielen wieder aktiv in der Einsteigerliga des Volleyball-Verbandes Pfalz. Gleich am
								ersten Spieltag, der in Turnierform in Edenkoben stattfand, konnten Elin Hardegger
								(Trikotnummer 3), Merle Marie Herrmann (13), Soe Ochs (4), Ashley Hildebrand (10), Lea
								Köhler (12), Alexia Hartmann (6), Jenna Neu (1), Mila Hingst (5) und Pamina Weber (9)
								zwei deutliche Siege feiern. Mit 25:09 und 25:14 Bällen wurde der TV Kirrweiler
								bezwungen. Wesentlich spannender verlief das Spiel gegen den stärkeren SC Mutterstadt,
								doch am Ende stand auch hier ein Zweisatzsieg mit 25:19 und 25:19 Bällen zu Buche. Der
								nächste Turniertag findet am 11. Januar 2026 in Ludwigshafen-Mundenheim statt, wo die
								Gegnerinnen von der Heimmannschaft VTV Mundenheim, dem VBC Haßloch und dem ASV Landau
								kommen.
							</p>
						</>
					}
				/>

				{/* Rheinland-Pfalzmeisterschaften */}
				<CardVertical
					featured
					title='Vier Titel bei den Rheinland-Pfalzmeisterschaften'
					image={Pfalzmeister}
					imageAlt='Pfalzmeister Läufer'
					text={
						<p>
							Die Leichtathletik-Saison 2024 geht in die Endphase. Von rund 50 regionalen und
							überregionalen Wettkämpfen kamen unsere Sportler mit zahlreichen guten Platzierungen und
							Podestplätzen zurück. Ein Highlight bildeten am 10.11.2024 in Laubach/Hunsrück die
							Rheinland- Pfalzmeisterschaften im Crosslauf, wo gleich vier Leichtathleten eine
							Goldmedaille in Empfang nahmen. Die 12jährige Emilia Becker wurde in 5:39 Minuten
							erstmals Rheinland-Pfalzmeisterin im Crosslauf. Nach 1540 Metern hatte Emilia zehn
							Sekunden Vorsprung auf die W12-Zweitplatzierte und ließ zudem 20 Mädchen der
							Altersklasse U14 hinter sich. Mit einer Zeit von 16:01 Minuten ist Paula Franz neue
							Landesmeisterin der weiblichen Jugend U20. Rheinland-Pfalzmeister auf der
							9050-Meter-Langdistanz wurde Alexander Köhler. Von Beginn an setzte sich der 27-Jährige
							an die Spitze des Läuferfeldes. Nur in der ersten von fünf Runden konnte Verfolger
							Martin Müller (LG Meulenwald Föhren) mithalten und gratulierte Alexander für den
							Titelgewinn nach 32:11 Minuten im Ziel. Den vierten Titel bei den
							Rheinland-Pfalzmeisterschaften für den TV Lemberg steuerte Susanne Meyer bei, die in
							38:14 Minuten die Frauenwertung gewann. Drei Bronzemedaillen von Ole Schöndorf (Jugend
							M15), Sophie Meyer (Jugend W14) und die U16-Mannschaft in der Besetzung Fredrik Arnold,
							David Bauer und Ole Schöndorf komplettierten die Medaillensammlung.
						</p>
					}
				/>
				<CardVertical
					featured
					title='Pfalzmeister mit großem Vorsprung'
					image={Turnen}
					imageAlt='Geräteturnerinnen'
					text={
						<p>
							Auf einen goldenen Herbst blicken die Gerätturnerinnen. Bei den Pfalz-Meisterschaften am
							29.09.2024 in Bad Dürkheim erturnten die beiden TVL-Teams zwei Medaillensätze.
							Mannschaftsgold ging an die Turnerinnen der{' '}
							<span className='whitespace-nowrap'>AK-Stufen 7-10</span>. Nach ihrem sehr guten Auswahl
							Pflicht- Vierkampf mit 164,10 Punkten hatten Charlotte Adler, Maëlle Burkhart, Katharina
							Nussbaum, Ksenya Varban und Marli Goldtooth über acht Punkte Vorsprung auf den
							Zweitplatzierten, den TV Erlenbach. Im Auswahl Pflicht-Vierkampf AK7 erreichten die
							TVL-Turnerinnen Mila Bartonneck, Michele Bender, Elsa Engermann, Karter Goss, Za’Naiya
							Hines, Emma Scheidel und Emma Wafzig mit 143,50 Punkten den dritten Platz, hinter der
							TSG Haßloch und dem TV Wörth.
						</p>
					}
				/>

				{/* <CardVertical
					title='Zeltlager 2024'
					text={
						<div>
							<p className='font-bold'>
								Von 29.05.24 01.06.24 auf dem Turngelände in Lemberg
							</p>
							<p>
								Lagerfeuer - Nachtwanderung - Bastelarbeiten - Spiele u. v. m.
								warten auf Euch.
							</p>
						</div>
					}
					image={ZeltlagerPlakat}
				/> */}
				{/* 
				<CardVertical
					title='Comedy Dinner'
					text={
						<div>
							<p className='font-bold'>
								Am 27.04.24 ab 19:30 Uhr (Einlass 17:30 Uhr)
							</p>
							<p>
								Vorverkauf Di + Do 18-20 Uhr in unserer Turnhalle
								Fischweiherstraße 29, oder Tel. Marion Becker 0175 / 3834517
							</p>
						</div>
					}
					image={Comedy}
				/> */}
				{/* <CardVertical
					title='3. TVL Tour'
					text={
						<div>
							<p className='font-bold'>Am 01.05 von 10:00 bis 11:00 Uhr</p>
							<p>
								Start an der Turnhalle. Strecke ist Kinderwagentauglich. Nach
								der Tour erwartet euch das Spielmobil sowie Kartoffelsuppe,
								Kaffee & Kuchen und vieles mehr.
							</p>
						</div>
					}
					image={TVLTour}
				/> */}
				<CardVertical
					title='Yoga für Schwangere'
					text={
						<>
							<p>Alle Trimester und Yogalevel sind Willkommen!</p>
							<p className='font-bold'>IMMER MONTAGS 17:15-18:15 UHR</p>
							<p>
								Infos und Anmeldung per WhatsApp 017684548496 oder E-Mail an
								isabellgross.mobile@gmail.com
							</p>
						</>
					}
					image={Yoga}
				/>
				<CardVertical
					title='Sportabzeichen'
					text={
						<>
							<p>
								Du willst das Sportabzeichen erwerben? Oder willst du dich nur ab und zu in
								geselliger Runde sportlich betätigen? Dann bist bei uns genau richtig.
							</p>
							<p className='font-bold'>Jeden Dienstag um 19 Uhr</p>
							<p>
								Das Alter ist egal - ob 18 oder 88 !!! Komm zum Schnuppertraining zur
								Sportabzeichengruppe des TV Lemberg.
							</p>
							<p>
								<span className='font-bold'>
									Kontakt: <br />
								</span>
								Volker Ringelspacher, Tel.: 06331-40472
							</p>
						</>
					}
					image={DSA}
				/>
			</div>

			<div className='my-10 text-center'>
				<h2 className='mb-4 text-2xl font-bold'>Facebook</h2>
				<iframe
					src='https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Ftv1891lemberg&width=325&height=400&small_header=false&adapt_container_width=true&&appId=1078104429767809'
					allowFullScreen={true}
					width='325'
					height='175'
					className='mx-auto align-center'
					allow='autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share'></iframe>
			</div>
		</div>
	);
}
