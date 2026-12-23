import { Row, type RowProps } from '../../blocks/row/row'

export type HintProps = Pick<RowProps<'div'>, 'children' | 'tone' | 'level' | 'head'>

export function Hint({ head, ...props }: HintProps) {
  const { level, children, ...rest } = props
  return (
    <Row {...rest}>
      <span data-level={level}>{head ? <strong>{children}</strong> : children}</span>
    </Row>
  )
}
