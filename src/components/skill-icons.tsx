import { Brain as B, Code as C, Cpu as P, Link2, MessageCircle as M, MessagesSquare as S, Palette as Pa, PenTool as Pe, Server as Se, Sparkles as Sp, Users as U, Workflow as W, type LucideIcon } from 'lucide-react'

// Nudged upwards so the folder pocket does not cover the symbol.
const white = (Icon: LucideIcon) => () => <Icon size="44%" color="#fff" strokeWidth={1.8} style={{ translate: '0 -40%' }} aria-hidden="true" />

export const Brain = white(B), Code = white(C), Cpu = white(P), MessageCircle = white(M), MessagesSquare = white(S)
export const Palette = white(Pa), PenTool = white(Pe), Server = white(Se), Sparkles = white(Sp), Users = white(U), Workflow = white(W)
export const Link = white(Link2)
