import type { Register } from 'claude-code'

export const register: Register = on => {
  on('ui.render', { component: 'AbovePrompt' }, ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }

    const { Box, Button } = $.ui.resolve(e)

    return (
      <Box justifyContent="flex-end">
        <Button
          key="thumbs-up"
          label="👍"
          onPress={async () => {
            await $.prompt.submit({ text: '👍', asUser: true, consent: 'Pressed 👍' })
          }}
        />
      </Box>
    )
  })
}
