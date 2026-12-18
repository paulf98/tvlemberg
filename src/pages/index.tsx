import Yoga from '../../public/images/Yoga.jpg';
import DSA from '../../public/images/DSA.png';
import Pfalzmeister from '../../public/images/pfalzmeister.png';
import Turnen from '../../public/images/Gerätturnen.png';
import Volleyball from '../../public/images/Volleyball.jpg';
import VolleyballTVL from '../../public/images/Volleyball-TVL.jpg';
import VolleyballKreisklasse from '../../public/images/Volleyball-Kreisklasse.jpg';
import EmiliaBecker from '../../public/images/Emilia-Becker.jpg';
import HelferGesucht from '../../public/images/Helfer-gesucht.jpg';
import PfalzCupSpiegel from '../../public/images/Pfalz-Cup-Medaillenspiegel.jpg';
import GeraetturnenPfalzCup from '../../public/images/Geraetturnen-Pfalz-Cup.jpg';
import SandraSchneider from '../../public/images/Sandra-Schneider.jpg';
import Landstuhl1 from '../../public/images/Weihnachtsmarktlauf-Landstuhl-1.jpg';
import Landstuhl2 from '../../public/images/Weihnachtsmarktlauf-Landstuhl-2.jpg';
import Landstuhl3 from '../../public/images/Weihnachtsmarktlauf-Landstuhl-3.jpg';
import Landstuhl4 from '../../public/images/Weihnachtsmarktlauf-Landstuhl-4.jpg';
import Landstuhl5 from '../../public/images/Weihnachtsmarktlauf-Landstuhl-5.jpg';
import Landstuhl6 from '../../public/images/Weihnachtsmarktlauf-Landstuhl-6.jpg';
import Landstuhl7 from '../../public/images/Weihnachtsmarktlauf-Landstuhl-7.jpg';
import VolleyballHeimspieltag from '../../public/images/Volleyball-Heimspieltag.jpg';
import Luxemburg1 from '../../public/images/Hallenmeeting-Luxemburg-1.jpg';
import Luxemburg2 from '../../public/images/Hallenmeeting-Luxemburg-2.jpg';
import Luxemburg3 from '../../public/images/Hallenmeeting-Luxemburg-3.jpg';
import Luxemburg4 from '../../public/images/Hallenmeeting-Luxemburg-4.jpg';
import Luxemburg5 from '../../public/images/Hallenmeeting-Luxemburg-5.jpg';
import Luxemburg6 from '../../public/images/Hallenmeeting-Luxemburg-6.jpg';
import CardVertical from '../components/CardVertical';

export default function Home() {
	return (
		<div className='mx-auto w-full max-w-6xl'>
			<h1 className='mb-8 text-center text-3xl font-bold tracking-tight md:text-4xl'>Neuigkeiten</h1>
			<div className='grid grid-cols-1 items-start gap-8 xl:grid-cols-2'>
				<CardVertical
					featured
					title='Erfolgreicher Hallenauftakt in Luxemburg – Zwei Siege und Qualifikation für die Deutschen Jugend-Hallenmeisterschaften'
					image={Luxemburg1}
					imageAlt='Arthur Hildebrandt mit Startnummer 9728 beim Anlauf zum Hochsprung'
					gallery={[
						{ image: Luxemburg2, alt: 'Arthur Hildebrandt im Gespräch in der Coaching Zone' },
						{ image: Luxemburg3, alt: 'Arthur Hildebrandt überquert die Hochsprunglatte' },
						{ image: Luxemburg4, alt: 'Anzeigetafel: Hildebrandt Arthur, 9728 TV Lemberg, Höhe 1.95' },
						{ image: Luxemburg5, alt: 'Emilia Becker mit Startnummer 9727 an der Spitze des 1.000-m-Laufs' },
						{ image: Luxemburg6, alt: 'Emilia Becker führt das Feld in der Kurve an' },
					]}
					text={
						<>
							<p>
								Am dritten Advent, dem 13. Dezember 2026, war der TV Lemberg mit unseren beiden
								Nachwuchsathleten Arthur Hildebrandt und Emilia Becker beim internationalen
								Hallenmeeting „Regio 1“ in der Coque in Luxemburg vertreten. Bei der vom
								luxemburgischen Leichtathletikverband ausgerichteten Veranstaltung konnten sich beide
								gegen die internationale Konkurrenz durchsetzen. Mit zwei Siegen, einer neuen
								persönlichen Hallenbestleistung und zwei erfüllten Qualifikationsnormen für die
								anstehenden Meisterschaften gelang uns ein erfolgreicher Auftakt in die Hallensaison
								2026/2027.
							</p>
							<h3>Arthur Hildebrandt steigert persönliche Hallenbestleistung auf 1,95&nbsp;m</h3>
							<p>
								Einen erfolgreichen Wettkampf absolvierte Arthur Hildebrandt im Hochsprung. Der
								17-jährige Nachwuchsathlet stieg bei einer Höhe von 1,80&nbsp;m in den Wettbewerb ein
								und übersprang sowohl diese Höhe als auch die anschließenden 1,85&nbsp;m und
								1,90&nbsp;m jeweils im ersten Versuch.
							</p>
							<p>
								Bei 1,95&nbsp;m benötigte Arthur drei Versuche, ehe er die Latte erfolgreich überquerte
								und damit eine neue persönliche Hallenbestleistung aufstellte. Bereits zu Beginn der
								Hallensaison näherte er sich damit bis auf drei Zentimeter seiner im Freien erzielten
								persönlichen Bestleistung von 1,98&nbsp;m. Anschließend versuchte sich Arthur an der
								Zwei-Meter-Marke, die er an diesem Tag jedoch noch nicht überwinden konnte.
							</p>
							<p>
								Mit seiner Leistung von 1,95&nbsp;m gewann Arthur nicht nur die Wertung der männlichen
								Jugend U18, sondern auch den gesamten altersklassenübergreifenden Hochsprungwettbewerb.
							</p>
							<p>
								Von besonderer Bedeutung ist die erzielte Höhe mit Blick auf die bevorstehenden
								Meisterschaften im kommenden Jahr. Mit 1,95&nbsp;m erfüllte Arthur sowohl die
								Qualifikationsnorm für die Süddeutschen Hallenmeisterschaften der Männer, die am 6. und
								7. Februar 2027 im Sindelfinger Glaspalast stattfinden, als auch die Norm für die
								Deutschen Jugend-Hallenmeisterschaften U20 vom 26. bis 28. Februar 2027 in Halle
								(Saale).
							</p>
							<p>
								Damit hat Arthur bereits vor seinem altersklassenbedingten Wechsel in die U20 die
								erforderlichen Mindestleistungen für beide Meisterschaften erzielt und kann seine
								weitere Vorbereitung gezielt auf diese beiden Saisonhöhepunkte ausrichten.
							</p>
							<h3>Emilia Becker gewinnt bei ihrem Debüt über 1.000&nbsp;m</h3>
							<p>
								Auch Emilia Becker gelang ein erfolgreicher Einstieg in die Hallensaison. Die
								14-jährige Mittelstreckenläuferin absolvierte in Luxemburg ihren ersten Wettkampf über
								die 1.000-m-Distanz. Insgesamt gingen in der weiblichen Jugend U16 16 Läuferinnen in
								zwei Zeitläufen an den Start.
							</p>
							<p>
								In einem bis zum Schluss spannenden Rennen stellte Emilia neben ihrer läuferischen
								Leistungsfähigkeit auch ihr taktisches Geschick unter Beweis. Als die ein Jahr ältere
								Luxemburgerin Vivienne Jones in der letzten Runde einen Angriff startete, konnte Emilia
								diesen erfolgreich kontern und sich im weiteren Rennverlauf erneut durchsetzen.
							</p>
							<p>
								Nach 3:03,94&nbsp;min überquerte Emilia mit einem Vorsprung von 29
								Hundertstelsekunden als Erste die Ziellinie. Damit sicherte sie sich bei ihrem Debüt
								über diese Distanz sowohl den Sieg in ihrem Zeitlauf als auch den Gesamtsieg in der
								weiblichen Jugend U16.
							</p>
							<h3>Vielversprechender Auftakt in die Hallensaison</h3>
							<p>
								Mit zwei Siegen aus zwei Starts können wir auf einen erfolgreichen Wettkampftag in
								Luxemburg zurückblicken. Während Arthur mit seiner neuen Hallenbestleistung bereits die
								Qualifikationsnormen für zwei überregionale Meisterschaften erfüllte, konnte Emilia bei
								ihrem Debüt über 1.000&nbsp;m sowohl läuferisch als auch taktisch überzeugen.
							</p>
							<p>
								Die gezeigten Leistungen stimmen uns zuversichtlich für den weiteren Verlauf der
								Hallensaison und die anstehenden Meisterschaften im neuen Jahr.
							</p>
						</>
					}
				/>

				<CardVertical
					featured
					title='Volleyballerinnen jetzt auf Relegationsplatz'
					image={VolleyballHeimspieltag}
					imageAlt='Volleyballmannschaft des TV Lemberg mit Trainern und Spielstand 16:25'
					text={
						<>
							<p>
								Mit zwei deutlichen Siegen feierten die TVL-Mädels um die Trainer Axel Klug und
								Bernd Herrmann einen sehr erfolgreichen Heimspieltag in der Freizeithalle.
							</p>
							<p>
								TV Lemberg – VTV Mundenheim II 3:0 (25:01; 25:02; 25:06)
								<br />
								TV Lemberg – TV Rodenbach V 3:1 (24:26; 25:08; 25:04; 25:16)
							</p>
							<p>
								Die Story des ersten Spiels ist schnell erzählt. Mit sehr guten druckvollen
								Aufschlägen hatten die Gegner enorme Probleme und diesen nichts entgegenzusetzen.
								So gewann der TVL gegen den VTV Mundenheim deutlich mit 3:0 Sätzen und 75:09
								Bällen.
							</p>
							<p>
								Die Vorbereitung auf das erwartet schwere Spiel gegen den TV Rodenbach gestaltete
								sich schwierig, da man sich nicht optimal einspielen konnte. Im ersten Satz war es
								ein zähes Ringen um jeden Punkt, das Spiel sehr offen. Eigentlich lag das TVL-Team
								immer vorne, am Ende wurde es aber wieder eng, der Satz ging in die Verlängerung und
								letztlich an den TV Rodenbach.
							</p>
							<p>
								Ab dem zweiten Satz wurden unsere Mädels immer besser. Viel mehr Bewegung auf dem
								Spielfeld und besseres Annahmeverhalten zogen dem Gegner den Stecker. Fast alle
								längeren Ballwechsel gingen nun an unser Team und somit gewannen die Mädels die
								Sätze zwei, drei und vier hochverdient mit einer sehr guten Teamleistung. Der TV
								Lemberg konnte sich durch die zwei Siege auf den zweiten Tabellenplatz der
								Kreisklasse verbessern.
							</p>
							<p>
								Vielen Dank an das zahlreiche Publikum, das unsere Volleyballmannschaft lautstark
								unterstützte, und den Mamas für die großartige Bewirtung.
							</p>
							<p className='text-sm'>
								Das TVL-Team von links: Trainer Axel Klug, Zoe Röser, Merle Herrmann, Soe Ochs,
								Pamina Weber, Alexia Hartmann, Mia Leiser, Rumesa Neziri, Silin Abusaeed, Trainer
								Bernd Herrmann
							</p>
						</>
					}
				/>

				<CardVertical
					featured
					title='Drei Gesamtsiege für den TV Lemberg beim Weihnachtsmarktlauf in Landstuhl'
					image={Landstuhl1}
					imageAlt='Läufer des TV Lemberg mit Startnummer 1130 an der Spitze des Hauptlaufs'
					gallery={[
						{ image: Landstuhl2, alt: 'Zwei Läufer des TV Lemberg im Hauptlauf' },
						{ image: Landstuhl3, alt: 'Läufer des TV Lemberg mit Startnummer 1129' },
						{ image: Landstuhl4, alt: 'Läufer des TV Lemberg mit Startnummer 1126 zeigt den Daumen nach oben' },
						{ image: Landstuhl5, alt: 'Siegerin des Frauenwettbewerbs auf dem Siegerpodest mit Urkunde' },
						{ image: Landstuhl6, alt: 'Läuferin des TV Lemberg mit Kinderwagen auf der Strecke' },
						{ image: Landstuhl7, alt: 'Läuferin des TV Lemberg mit Urkunde' },
					]}
					text={
						<>
							<p>
								Am ersten Adventssonntag, dem 29. November 2026, fand der 36. Weihnachtsmarktlauf in
								Landstuhl statt. Insgesamt erreichten 446 Läuferinnen und Läufer im Haupt- und
								Schülerlauf das Ziel in der Innenstadt. Der TVL war mit 16 Athletinnen und Athleten
								vertreten und konnte drei Gesamtsiege, fünf Altersklassensiege sowie einen zweiten
								Platz als Team in der Leistungswertung erzielen.
							</p>
							<h3>Doppelsieg im Hauptlauf</h3>
							<p>
								Über die 7,2&nbsp;km lange Strecke sicherte sich Alexander Köhler in einer Zeit von
								22:44 Minuten mit über einer Minute Vorsprung seinen dritten Gesamtsieg in Folge.
								Gegenüber dem Vorjahr verbesserte Alexander seine Laufzeit um rund neun Sekunden.
							</p>
							<p>
								Für unseren zweiten Gesamtsieg im Hauptlauf sorgte die erst 14-jährige Emilia
								Becker. In einer Zeit von 28:04 Minuten setzte sie sich mit 43 Sekunden Vorsprung
								gegen die gesamte Frauenkonkurrenz durch und belegte im Gesamtklassement aller 332
								Teilnehmenden den 28. Platz.
							</p>
							<p>
								Auch unsere weiteren Athletinnen und Athleten erzielten gute Ergebnisse. Jens Becker
								erreichte in 25:15 Minuten den siebten Gesamtplatz und gewann die Altersklasse M45.
								Nils Raab belegte in 27:29 Minuten den 20. Platz bei den Männern. Verena Becker
								erreichte in 32:12 Minuten den neunten Platz bei den Frauen und belegte den dritten
								Platz in der Altersklasse W40.
							</p>
							<p>
								In der Leistungswertung, in die jeweils die zehn schnellsten Läuferinnen und Läufer
								eines Vereins eingingen, konnten wir uns den zweiten Platz sichern. Zu diesem
								Mannschaftserfolg trugen Alexander Köhler, Jens Becker, Nils Raab, Emilia Becker,
								Verena Becker, Steffen Bergner, Volker Ringelsbacher, Aline Köhler, Paulina Bergner
								und Madeleine Bergner bei.
							</p>
							<h3>Gesamtsieg und weitere Podestplätze im Schülerlauf</h3>
							<p>
								Auch im Schülerlauf über 1.300&nbsp;m war der TV Lemberg mit sechs
								Nachwuchsathletinnen und -athleten vertreten. Im Teilnehmerfeld von 114 Schülerinnen
								und Schülern setzte sich Moritz Becker in 4:43 Minuten durch und sicherte sich neben
								dem Gesamtsieg auch den Sieg in der Altersklasse U14.
							</p>
							<p>
								Adrian Papert erreichte in 4:54 Minuten einen hervorragenden dritten Gesamtplatz und
								gewann die Altersklasse U12. Damit stellten wir zwei der drei Erstplatzierten im
								Schülerlauf.
							</p>
							<p>
								Aurelia Papert belegte in 7:11 Minuten den dritten Platz in der Altersklasse U8.
								Sebastian Moosmann (6:21 Minuten), Katharina Becker (6:57 Minuten) und Maya
								Michailowski (7:48 Minuten) komplettierten unser Mannschaftsergebnis im Schülerlauf.
							</p>
						</>
					}
				/>

				<CardVertical
					featured
					title='Volleyballerinnen starten gut in der Kreisklasse'
					image={VolleyballKreisklasse}
					imageAlt='Volleyballmannschaft des TV Lemberg mit Spielstand 7:25'
					text={
						<>
							<p>
								Mit einem sehr souveränen Sieg kehrten die TVL-Mädels vom dritten Spieltag der
								Kreisklasse West aus Ludwigshafen zurück. Spielerisch und technisch waren die
								Lemberger Volleyballerinnen über die gesamte Spielzeit klar das bessere Team, was
								sich im Ergebnis deutlich widerspiegelte. Konsequent wurde die Marschroute der
								Trainer Axel Klug und Bernd Herrmann umgesetzt, die sehr zufrieden mit der
								Vorstellung der Mädels waren.
							</p>
							<p>
								Den ersten Sieg in der neuen Spielklasse feierte das junge Volleyballteam bereits
								zwei Wochen zuvor in Birkenheide. Die ersten beiden Sätze dominierten die
								TVL-Mädels nach Belieben. Druckvolle Aufschläge, gute Annahmen und variables Spiel
								stellten den Gegnerinnen vor eine unlösbare Aufgabe. Mit dem dritten Satz kam
								jedoch die Wende. Aufschläge wurden verschlagen, die Annahme passte nicht mehr und
								die Gastgeberinnen steigerten sich enorm. Das TVL-Team wurde immer unsicherer und
								verlor vollkommen den Faden. Auch den vierten Satz gewann der TV Birkenheide. So
								ging es in den Tiebreak-Satz, der zum Nervenkrimi wurde. Langsam konnte sich der
								TV Lemberg wieder steigern und größeren Druck aufbauen. Doch leichte Fehler
								hielten die Gegnerinnen immer wieder im Spiel. Letztlich gelang den
								TVL-Spielerinnen doch noch der verdiente Sieg.
							</p>
							<p>
								VBC Ludwigshafen – TV Lemberg 0:3 (10:25; 11:25; 07:25)
								<br />
								TSV Birkenheide – TV Lemberg 2:3 (7:25; 14:25; 25:20; 25:17; 10:15)
							</p>
							<p>
								Der Turnverein gratuliert recht herzlich für den erfolgreichen Start in der
								Kreisklasse. Weiter geht es beim ersten Heimspiel am 13. Dezember in der
								Freizeithalle, wo die Volleyballspielerinnen auf zahlreiche Zuschauer und große
								Unterstützung hoffen.
							</p>
							<p className='text-sm'>
								Das TVL-Team von links: Neziri Rumesa, Mia Leiser, Merle Herrmann, Alexia Hartmann,
								Silin Abusaeed, Pamina Weber, Lea Köhler, Soe Ochs, Ashley Hildebrand
								<br />
								Foto: TVL-Archiv
							</p>
						</>
					}
				/>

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
