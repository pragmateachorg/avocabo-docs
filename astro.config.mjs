// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.pragmateach.com',
	integrations: [
		starlight({
			title: {
				es: 'Centro de Ayuda de PragmaTeach',
				en: 'PragmaTeach Help Center',
				de: 'PragmaTeach Hilfe-Center',
			},
			description:
				'Documentación para administradores, docentes y estudiantes que usan PragmaTeach.',
			defaultLocale: 'root',
			locales: {
				root: { label: 'Español', lang: 'es' },
				en: { label: 'English', lang: 'en' },
				de: { label: 'Deutsch', lang: 'de' },
			},
			favicon: '/favicon.svg',
			social: [],
			customCss: ['./src/styles/custom.css'],
			components: {
				// Reserved for future overrides (e.g. custom Header/Hero).
			},
			sidebar: [
				{
					label: 'Introducción',
					translations: { en: 'Introduction', de: 'Einführung' },
					items: [
						{
							label: '¿Qué es PragmaTeach?',
							translations: { en: 'What is PragmaTeach?', de: 'Was ist PragmaTeach?' },
							slug: 'introduccion/que-es-pragmateach',
						},
						{
							label: 'Roles y accesos',
							translations: { en: 'Roles & access', de: 'Rollen & Zugänge' },
							slug: 'introduccion/roles-y-accesos',
						},
						{
							label: 'Inicia sesión y restablece tu contraseña',
							translations: { en: 'Log in & reset your password', de: 'Anmelden & Passwort zurücksetzen' },
							slug: 'introduccion/iniciar-sesion',
						},
						{
							label: 'Cómo usar esta documentación',
							translations: { en: 'How to use these docs', de: 'So nutzt du diese Dokumentation' },
							slug: 'introduccion/como-usar-esta-documentacion',
						},
					],
				},
				{
					label: 'Diseño Pedagógico',
					translations: { en: 'Pedagogical Design', de: 'Pädagogisches Konzept' },
					items: [
						{
							label: 'Glosario de términos',
							translations: { en: 'Glossary', de: 'Glossar' },
							slug: 'diseno-pedagogico/glosario',
						},
						{
							label: 'Nuestra filosofía de enseñanza',
							translations: { en: 'Our teaching philosophy', de: 'Unsere Lehrphilosophie' },
							slug: 'diseno-pedagogico/filosofia-de-ensenanza',
						},
						{
							label: 'Aprendizaje adaptativo',
							translations: { en: 'Adaptive learning', de: 'Adaptives Lernen' },
							slug: 'diseno-pedagogico/aprendizaje-adaptativo',
						},
						{
							label: 'Repetición espaciada y dominio',
							translations: { en: 'Spaced repetition & mastery', de: 'Spaced Repetition & Beherrschung' },
							slug: 'diseno-pedagogico/repeticion-espaciada-y-dominio',
						},
						{
							label: 'Lecciones de práctica y pruebas calificadas',
							translations: {
								en: 'Practice lessons & graded tests',
								de: 'Übungslektionen & bewertete Tests',
							},
							slug: 'diseno-pedagogico/lecciones-de-practica-y-calificadas',
						},
					],
				},
				{
					label: 'Aplicación para Docentes y Administradores',
					translations: {
						en: 'App for Teachers & Admins',
						de: 'App für Lehrkräfte & Admins',
					},
					items: [
						{
							label: 'Primeros pasos',
							translations: { en: 'Getting started', de: 'Erste Schritte' },
							slug: 'docentes/primeros-pasos',
						},
						{
							label: 'Crea tu primer curso',
							translations: { en: 'Create your first course', de: 'Erstelle deinen ersten Kurs' },
							slug: 'docentes/crea-tu-primer-curso',
						},
						{
							label: 'Lecciones y ejercicios',
							translations: { en: 'Lessons & exercises', de: 'Lektionen & Übungen' },
							slug: 'docentes/lecciones-y-ejercicios',
						},
						{
							label: 'Cómo sacar el mejor provecho de PragmaTeach',
							translations: { en: 'Getting the most out of PragmaTeach', de: 'So nutzt du PragmaTeach optimal' },
							slug: 'docentes/mejores-practicas',
						},
						{
							label: 'El calendario',
							translations: { en: 'Calendar', de: 'Kalender' },
							slug: 'docentes/calendario',
						},
						{
							label: 'Horarios',
							translations: { en: 'Timetable', de: 'Stundenplan' },
							slug: 'docentes/horarios',
						},
						{
							label: 'Las páginas',
							translations: { en: 'Pages', de: 'Seiten' },
							slug: 'docentes/las-paginas',
						},
						{
							label: 'Usuarios y grupos',
							translations: { en: 'Users & groups', de: 'Benutzer & Gruppen' },
							slug: 'docentes/gestion-usuarios',
						},
						{
							label: 'Comunicados y chat',
							translations: { en: 'Announcements & chat', de: 'Mitteilungen & Chat' },
							slug: 'docentes/gestion-comunicacion',
						},
						{
							label: 'Las métricas',
							translations: { en: 'Metrics', de: 'Metriken' },
							slug: 'docentes/metricas',
						},
						{
							label: 'Configuración de la institución',
							translations: { en: 'School settings', de: 'Schuleinstellungen' },
							slug: 'docentes/configuracion',
						},
						{
							label: 'Cómo utilizar Eli (IA)',
							translations: { en: 'Using Eli (AI)', de: 'Eli (KI) nutzen' },
							slug: 'docentes/eli',
						},
					],
				},
				{
					label: 'Aplicación para Estudiantes y Familiares',
					translations: {
						en: 'App for Students & Families',
						de: 'App für Schüler:innen & Familien',
					},
					items: [
						{
							label: 'Primeros pasos',
							translations: { en: 'Getting started', de: 'Erste Schritte' },
							slug: 'estudiantes/primeros-pasos',
						},
						{
							label: 'Conceptos y vocabulario',
							translations: { en: 'Concepts & vocabulary', de: 'Konzepte & Wortschatz' },
							slug: 'estudiantes/conceptos-vocabulario',
						},
						{
							label: 'Práctica de habilidades',
							translations: { en: 'Skill practice', de: 'Fähigkeiten üben' },
							slug: 'estudiantes/repaso-de-habilidades',
						},
						{
							label: 'Tu progreso',
							translations: { en: 'Your progress', de: 'Dein Fortschritt' },
							slug: 'estudiantes/tu-progreso',
						},
						{
							label: 'El progreso de tus hijos e hijas',
							translations: { en: "Your children's progress", de: 'Der Fortschritt deiner Kinder' },
							slug: 'estudiantes/progreso-de-tus-hijos',
						},
						{
							label: 'Comunicados',
							translations: { en: 'Announcements', de: 'Mitteilungen' },
							slug: 'estudiantes/comunicados',
						},
					],
				},
				// Studio and Live are hidden for now. Their pages are kept with
				// `draft: true`; to bring them back, remove that line and restore
				// the two sidebar groups from git history.
			],
		}),
	],
});
