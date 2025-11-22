import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Search, MoreVertical, Smile, Paperclip, Phone, Video, Image, CheckCheck } from 'lucide-react';
import { conversations } from '../data/mockData';
import type { Conversation } from '../data/mockData';

const Messages = () => {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(
    conversations[0]
  );
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedConversation]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [messageInput]);

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      console.log('Send message:', messageInput);
      setMessageInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const filteredConversations = conversations.filter((conv) =>
    conv.contactName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));

    if (hours < 24) {
      return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    }
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  };

  return (
    <div className="h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] bg-gray-50">
      <div className="h-full max-w-7xl mx-auto flex">
        {/* Sidebar - Conversations List */}
        <motion.div
          className={`${
            selectedConversation ? 'hidden md:flex' : 'flex'
          } w-full md:w-96 bg-white border-r border-gray-200 flex-col`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Search */}
          <div className="p-clamp-lg border-b border-gray-200">
            <div className="relative">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher une conversation..."
                className="w-full pl-12 pr-4 py-clamp-md bg-gray-100 rounded-2xl text-clamp-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conversation) => (
              <motion.button
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation)}
                className={`w-full p-clamp-lg border-b border-gray-100 hover:bg-gray-50 transition-colors text-left ${
                  selectedConversation?.id === conversation.id ? 'bg-primary-50' : ''
                }`}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-clamp-md">
                  <div className="relative flex-shrink-0">
                    <img
                      src={conversation.contactAvatar}
                      alt={conversation.contactName}
                      className="w-12 h-12 rounded-full"
                    />
                    {conversation.unread > 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {conversation.unread}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-clamp-base font-semibold text-gray-900 truncate">
                        {conversation.contactName}
                      </h3>
                      <span className="text-clamp-xs text-gray-500 flex-shrink-0">
                        {formatTime(conversation.timestamp)}
                      </span>
                    </div>
                    <p className="text-clamp-sm text-gray-600 truncate">
                      {conversation.lastMessage}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Chat Area */}
        <div className={`${selectedConversation ? 'flex' : 'hidden md:flex'} flex-1 flex-col bg-white`}>
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <motion.div
                className="p-clamp-lg border-b border-gray-200 flex items-center justify-between bg-white"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-clamp-md flex-1 min-w-0">
                  <button
                    onClick={() => setSelectedConversation(null)}
                    className="md:hidden text-gray-600 hover:text-primary-600 mr-2 flex-shrink-0"
                  >
                    ←
                  </button>
                  <div className="relative flex-shrink-0">
                    <img
                      src={selectedConversation.contactAvatar}
                      alt={selectedConversation.contactName}
                      className="w-12 h-12 rounded-full border-2 border-primary-100"
                    />
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-clamp-lg font-semibold text-gray-900 truncate">
                      {selectedConversation.contactName}
                    </h3>
                    <p className="text-clamp-xs text-green-600 flex items-center gap-1">
                      {isTyping ? (
                        <>
                          <span>En train d'écrire</span>
                          <span className="flex gap-0.5">
                            <span className="w-1 h-1 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                            <span className="w-1 h-1 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                            <span className="w-1 h-1 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                          </span>
                        </>
                      ) : (
                        'En ligne'
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <motion.button
                    className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="Appel vocal"
                  >
                    <Phone size={20} className="text-gray-600" />
                  </motion.button>
                  <motion.button
                    className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="Appel vidéo"
                  >
                    <Video size={20} className="text-gray-600" />
                  </motion.button>
                  <motion.button
                    className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="Plus d'options"
                  >
                    <MoreVertical size={20} className="text-gray-600" />
                  </motion.button>
                </div>
              </motion.div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-clamp-lg space-y-clamp-lg bg-gray-50">
                <AnimatePresence>
                  {selectedConversation.messages.map((message, index) => (
                    <motion.div
                      key={message.id}
                      className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'} group`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md xl:max-w-lg px-clamp-lg py-clamp-md rounded-2xl shadow-sm hover:shadow-md transition-shadow ${
                          message.isOwn
                            ? 'bg-primary-600 text-white rounded-br-sm'
                            : 'bg-white text-gray-900 rounded-bl-sm border border-gray-200'
                        }`}
                      >
                        <p className="text-clamp-base leading-relaxed break-words">{message.content}</p>
                        <div
                          className={`flex items-center gap-1 mt-1 justify-${message.isOwn ? 'end' : 'start'}`}
                        >
                          <p
                            className={`text-clamp-xs ${
                              message.isOwn ? 'text-primary-100' : 'text-gray-500'
                            }`}
                          >
                            {formatTime(message.timestamp)}
                          </p>
                          {message.isOwn && (
                            <CheckCheck size={14} className="text-primary-100" />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <motion.div
                className="p-clamp-lg border-t border-gray-200 bg-white"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex flex-col gap-clamp-md">
                  {/* Attachment buttons */}
                  <div className="flex items-center gap-2">
                    <motion.button
                      className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-600"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Joindre une image"
                    >
                      <Image size={20} />
                    </motion.button>
                    <motion.button
                      className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-600"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Joindre un fichier"
                    >
                      <Paperclip size={20} />
                    </motion.button>
                    <motion.button
                      className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-600"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Emoji"
                    >
                      <Smile size={20} />
                    </motion.button>
                  </div>

                  {/* Input area */}
                  <div className="flex items-end gap-clamp-md">
                    <textarea
                      ref={textareaRef}
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Écrire un message..."
                      rows={1}
                      className="flex-1 px-clamp-lg py-clamp-md bg-gray-100 rounded-2xl text-clamp-base focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none transition-all"
                      style={{ maxHeight: '120px', minHeight: '44px' }}
                    />
                    <motion.button
                      onClick={handleSendMessage}
                      className="bg-primary-600 hover:bg-primary-700 text-white p-clamp-md rounded-2xl transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                      whileHover={messageInput.trim() ? { scale: 1.05 } : {}}
                      whileTap={messageInput.trim() ? { scale: 0.95 } : {}}
                      disabled={!messageInput.trim()}
                    >
                      <Send size={24} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </>
          ) : (
            <div className="hidden md:flex flex-1 items-center justify-center bg-gray-50">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-clamp-lg bg-primary-100 rounded-full flex items-center justify-center">
                  <Send size={40} className="text-primary-600" />
                </div>
                <h3 className="text-clamp-2xl font-bold text-gray-900 mb-clamp-sm">
                  Vos messages
                </h3>
                <p className="text-clamp-base text-gray-600">
                  Sélectionnez une conversation pour commencer
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
