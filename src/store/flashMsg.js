// stores/flashMessage.js
import { defineStore } from 'pinia'
import { reactive } from 'vue'

export const useFlashMsgStore = defineStore('flashMessage', () => {
  const message = reactive({
    type: null,
    text: null,
  })

  const conflict = reactive({
    type: null,
    text: null,
  })

  function updateMessage(type = null, text = null) {
    Object.assign(message, {
      type,
      text,
    })
  }

  function conflictMessage(type = null, text = null) {
    Object.assign(conflict, {
      type,
      text,
    })
  }

  function resetMessage() {
    updateMessage()
  }

  function resetConflictMsg() {
    conflictMessage()
  }

  return {
    message,
    conflict,
    updateMessage,
    conflictMessage,
    resetMessage,
    resetConflictMsg,
  }
})
