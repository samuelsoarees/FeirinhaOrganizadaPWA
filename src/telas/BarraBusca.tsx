import { useLayoutEffect, useRef, type KeyboardEvent } from 'react'
import { DESCRICAO_ITEM_MAXIMO } from '../dominio/itens'
import { Mensagens } from '../dominio/mensagens'
import { IconeLupa } from './IconeLupa'

type Props = {
  texto: string
  aoMudar: (texto: string) => void
  aoFechar: () => void
}

// Faixa de busca abaixo do cabeçalho do detalhe. Quem abre deve fazê-lo dentro do próprio
// toque (flushSync), para o foco no campo abrir o teclado do iPhone.
export function BarraBusca({ texto, aoMudar, aoFechar }: Props) {
  const campo = useRef<HTMLInputElement>(null)

  useLayoutEffect(() => {
    campo.current?.focus()
  }, [])

  const aoTeclar = (evento: KeyboardEvent<HTMLInputElement>) => {
    if (evento.key === 'Enter') {
      // Fecha o teclado e deixa a lista filtrada à vista.
      evento.preventDefault()
      campo.current?.blur()
    } else if (evento.key === 'Escape') {
      evento.preventDefault()
      aoFechar()
    }
  }

  return (
    <div className="busca" role="search">
      <div className="campo busca-campo">
        <span className="campo-icone" aria-hidden="true">
          <IconeLupa />
        </span>
        <input
          ref={campo}
          type="search"
          aria-label={Mensagens.detalhe.buscarItem}
          placeholder={Mensagens.detalhe.buscarItem}
          maxLength={DESCRICAO_ITEM_MAXIMO}
          enterKeyHint="search"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          value={texto}
          onChange={(evento) => aoMudar(evento.target.value)}
          onKeyDown={aoTeclar}
        />
        <button type="button" className="busca-fechar" aria-label={Mensagens.detalhe.fecharBusca} onClick={aoFechar}>
          ✕
        </button>
      </div>
    </div>
  )
}
