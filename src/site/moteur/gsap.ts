/** Point d'entrée unique de gsap : ce module n'est importé que par des scènes chargées à la demande. */
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(Flip, ScrollTrigger)

export { gsap, Flip, ScrollTrigger }
